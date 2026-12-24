// Case builder (editor.html): open or create a case, add pictures, drag the
// bubbles into place, then download the case file. Nothing is uploaded
// anywhere: the page only produces a file for the site's content folder.
import '@fontsource/balsamiq-sans/400.css';
import '@fontsource/balsamiq-sans/700.css';
import '@fontsource/russo-one/400.css';
import '@fontsource/onest/400.css';
import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/700.css';
import './styles.css';
import './layout-v2.css';
import './editor.css';
import { state as site, loadConfig, loadUniverse, loadCase, loadCaseIndex, asset, escapeHtml as esc, universeList, ui } from './content.js';
import { frameHtml, fitBubbles, cameraTransform } from './comic.js';

const BLANK_IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const DRAFT_KEY = 'trainer-editor-draft-v1';
const BUBBLE_TYPES = [
  ['speech', 'Реплика'],
  ['thought', 'Мысль'],
  ['shout', 'Крик'],
  ['whisper', 'Шёпот'],
  ['sfx', 'Звук'],
];
const TAILS = [
  ['down', 'Вниз влево'],
  ['down-right', 'Вниз вправо'],
  ['up', 'Вверх'],
  ['left', 'Влево'],
  ['right', 'Вправо'],
  ['none', 'Без хвостика'],
];
const LETTERS = ['А', 'Б', 'В', 'Г'];

// ------------------------------------------------------------------ state
const S = {
  unis: {}, // id -> universe data
  uid: null,
  uni: null,
  heroId: null,
  catalog: [], // existing cases
  caseData: null,
  sel: { kind: 'story', i: 0, o: 0, j: 0 },
  bi: null, // selected bubble index
  si: null, // selected zoom shot index
  tab: 'slide',
  files: new Map(), // image path -> { file, url, name } (pictures added in this session)
  dirty: false,
  currentKey: '',
};

const lang = () => site.config.defaultLanguage || 'ru';
const getLoc = (v) => (v == null ? '' : typeof v === 'string' ? v : v[lang()] ?? Object.values(v)[0] ?? '');
const setLoc = (o, k, val) => {
  if (o[k] && typeof o[k] === 'object') o[k][lang()] = val;
  else o[k] = val;
};
const clamp = (n, a, b) => Math.min(Math.max(n, a), b);
const round1 = (n) => Math.round(n * 10) / 10;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ------------------------------------------------------------------ blanks
const blankFrame = () => ({ image: '', alt: '', caption: '', bubbles: [] });
const blankOption = (id, best = false) => ({ id, label: '', best, frames: [blankFrame()], explanation: '' });
const blankCase = (hero = null, order = 1) => ({
  id: 'new-case',
  hero,
  order,
  title: 'Новая история',
  summary: '',
  frames: [blankFrame()],
  choice: { frame: blankFrame(), prompt: '', options: [blankOption('option-1', true), blankOption('option-2')] },
  takeaway: '',
});

// ------------------------------------------------------------------ helpers on the case
function curFrame() {
  const c = S.caseData;
  const s = S.sel;
  if (s.kind === 'story') return c.frames[s.i];
  if (s.kind === 'key') return c.choice.frame;
  return c.choice.options[s.o]?.frames[s.j];
}

function ensureSel() {
  const c = S.caseData;
  const s = S.sel;
  if (s.kind === 'story') s.i = clamp(s.i, 0, c.frames.length - 1);
  else if (s.kind === 'out') {
    const o = c.choice.options[s.o];
    if (!o) S.sel = { kind: 'key', i: 0, o: 0, j: 0 };
    else s.j = clamp(s.j, 0, o.frames.length - 1);
  }
  if (!curFrame()) S.sel = { kind: 'key', i: 0, o: 0, j: 0 };
  const f = curFrame();
  if (S.bi != null && !f.bubbles?.[S.bi]) S.bi = null;
  if (S.si != null && !f.shots?.[S.si]) S.si = null;
}

function resolveSrc(path) {
  if (!path) return BLANK_IMG;
  if (S.files.has(path)) return S.files.get(path).url;
  return asset(S.uni.folder, path);
}

function allFrames(c) {
  return [...c.frames, c.choice.frame, ...c.choice.options.flatMap((o) => o.frames)];
}

function defaultWho() {
  return S.caseData.hero || S.uni.heroes.find((h) => h.playable)?.character || Object.keys(S.uni.characters)[0] || '';
}

// ------------------------------------------------------------------ shell
const root = document.getElementById('ed');
root.innerHTML = `
<header class="ed__bar">
  <strong class="ed__brand">Конструктор историй</strong>
  <label class="ed__field">Мир <select id="uni"></select></label>
  <label class="ed__field">Герой <select id="hero"></select></label>
  <label class="ed__field">Открыть <select id="open"></select></label>
  <button class="btn btn--small" data-act="new">+ Новая</button>
  <button class="btn btn--small" data-act="import">Загрузить…</button>
  <span class="ed__spacer"></span>
  <span class="ed__dirty" id="dirty" hidden>● не сохранено</span>
  <button class="btn btn--small btn--primary" data-act="export">Скачать файл…</button>
  <a class="btn btn--small btn--ghost" href="index.html">← На сайт</a>
</header>
<div class="ed__notice" id="notice" hidden></div>
<main class="ed__main">
  <nav class="ed__list" id="list" aria-label="Слайды"></nav>
  <section class="ed__canvas" id="canvas-col"><div id="canvas"></div></section>
  <aside class="ed__insp" id="insp"></aside>
</main>
<dialog id="dlg" class="modal"></dialog>
<input type="file" id="imgfile" accept="image/*" hidden />
<input type="file" id="jsonfile" accept=".json,application/json" hidden />`;

const elList = $('#list');
const elCanvas = $('#canvas');
const elInsp = $('#insp');
const elDlg = $('#dlg');

// ------------------------------------------------------------------ dirty + draft
let saveTimer = null;
function markDirty() {
  S.dirty = true;
  $('#dirty').hidden = false;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ uid: S.uid, heroId: S.heroId, caseData: S.caseData, t: Date.now() }));
    } catch {
      /* storage full or blocked: the download still works */
    }
  }, 400);
}
function markClean() {
  S.dirty = false;
  $('#dirty').hidden = true;
}
window.addEventListener('beforeunload', (e) => {
  if (S.dirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});

function notice(html) {
  const n = $('#notice');
  n.innerHTML = html;
  n.hidden = !html;
}

// ------------------------------------------------------------------ rendering: slide list
function slideBtn(kind, i, o, j, label, f, active) {
  return `<button class="slide ${active ? 'is-on' : ''}" data-act="sel" data-kind="${kind}" data-i="${i}" data-o="${o}" data-j="${j}">
    <span class="slide__thumb"><img src="${esc(resolveSrc(f.image))}" alt="" draggable="false"/></span>
    <span class="slide__label">${esc(label)}</span>
    <span class="slide__n" title="Реплики">💬 ${(f.bubbles || []).length}</span>
  </button>`;
}

function renderList() {
  const c = S.caseData;
  const s = S.sel;
  const story = c.frames.map((f, i) => slideBtn('story', i, 0, 0, `Кадр ${i + 1}`, f, s.kind === 'story' && s.i === i)).join('');
  const key = slideBtn('key', 0, 0, 0, 'Ключевой момент', c.choice.frame, s.kind === 'key');
  const opts = c.choice.options
    .map((o, oi) => {
      const frames = o.frames.map((f, j) => slideBtn('out', 0, oi, j, `Итог ${j + 1}`, f, s.kind === 'out' && s.o === oi && s.j === j)).join('');
      return `<div class="optgroup">
        <p class="optgroup__title"><b>${LETTERS[oi] || oi + 1}</b> ${esc(getLoc(o.label) || '(пока без текста)')} ${o.best ? '<span class="star" title="Лучший ответ">★</span>' : ''}</p>
        ${frames}
        ${o.frames.length < 2 ? `<button class="slide slide--add" data-act="add-out" data-o="${oi}">+ Кадр итога</button>` : ''}
      </div>`;
    })
    .join('');
  elList.innerHTML = `
    <h2 class="ed__h">История</h2>${story}
    <button class="slide slide--add" data-act="add-story">+ Кадр истории</button>
    <h2 class="ed__h">Ключевой момент</h2>${key}
    <h2 class="ed__h">После выбора</h2>${opts}`;
}

// ------------------------------------------------------------------ rendering: canvas
const markSelected = () => {
  elCanvas.querySelectorAll('.bubble').forEach((b) => b.classList.toggle('is-selected', Number(b.dataset.bi) === S.bi));
  elCanvas.querySelectorAll('.shot').forEach((r) => r.classList.toggle('is-selected', Number(r.dataset.si) === S.si));
};

// ------------------------------------------------------------------ zoom shots (camera)
// Each shot is a rectangle with the picture's own shape: { x, y, w } in %, the
// player zooms so the rectangle fills the frame. Numbers show the order.
const SHOT_COLORS = ['#e8734f', '#1f6fd1', '#0f7a6f', '#8a4bd6', '#c9a000'];
const shotsHtml = (f) =>
  (f.shots || [])
    .map(
      (r, k) => `<div class="shot" data-si="${k}" style="--sc:${SHOT_COLORS[k % SHOT_COLORS.length]};left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.w}%">
        <span class="shot__n" data-shot-move title="Тяни, чтобы двигать">${k + 1}${r.line != null ? ` · реплика ${r.line + 1}` : ''}</span>
        <span class="shot__edge shot__edge--t" data-shot-move></span><span class="shot__edge shot__edge--b" data-shot-move></span>
        <span class="shot__edge shot__edge--l" data-shot-move></span><span class="shot__edge shot__edge--r" data-shot-move></span>
        <span class="shot__size" data-shot-size title="Тяни, чтобы менять размер"></span>
      </div>`,
    )
    .join('');
const fitShot = (r) => {
  r.w = round1(clamp(r.w, 15, 100));
  r.x = round1(clamp(r.x, 0, 100 - r.w));
  r.y = round1(clamp(r.y, 0, 100 - r.w));
};

function renderCanvas() {
  const f = curFrame();
  const src = resolveSrc(f.image);
  const tag = S.sel.kind === 'key' ? ui('keyMoment') : S.sel.kind === 'out' ? ui('whatNext') : '';
  const old = elCanvas.querySelector('.frame > img');
  elCanvas.innerHTML = `<div class="canvas__inner" data-drop>
      ${frameHtml(f, { chars: S.uni.characters, src, tag, edit: true })}
      <div class="missing" hidden><b>Картинки пока нет</b><span>Перетащи сюда изображение или нажми «Выбрать файл» справа.</span></div>
    </div>
    <div class="canvas__bar"><button class="btn btn--small btn--primary" data-act="preview">▶ Проиграть слайд</button>
      <span>${f.shots?.length ? `Планов приближения: ${f.shots.length}` : 'Без приближения: слайд показывается целиком'}</span></div>
    <p class="canvas__hint">Тяни пузырь, чтобы двигать · рамку приближения двигай за любой край, размер меняй за уголок · стрелки сдвигают выбранное (Shift = шаг больше) · Delete удаляет · перетащи картинку на кадр, чтобы заменить её</p>`;
  $('.frame', elCanvas).insertAdjacentHTML('beforeend', shotsHtml(f));
  const img = $('.frame > img', elCanvas);
  const miss = $('.missing', elCanvas);
  if (old && old.getAttribute('src') === img.getAttribute('src')) img.replaceWith(old);
  const cur = $('.frame > img', elCanvas);
  const check = () => {
    miss.hidden = !!f.image && cur.complete && cur.naturalWidth > 0;
    if (!f.image) miss.hidden = false;
  };
  cur.addEventListener('error', () => {
    miss.hidden = false;
    miss.innerHTML = `<b>Картинка не найдена</b><span>${esc(f.image)} ещё нет в папке images сайта. Перетащи файл сюда, чтобы увидеть его.</span>`;
  });
  cur.addEventListener('load', () => {
    check();
    fitBubbles(elCanvas);
  });
  check();
  fitBubbles(elCanvas);
  markSelected();
}

// ------------------------------------------------------------------ heroes + order
const heroName = (uni, id) => getLoc(uni?.characters?.[id]?.name) || id || '— без героя —';
// cases already in the folder for this world + hero (the open case left out)
const heroCases = (uid, hero, exceptId = S.caseData?.id) =>
  S.catalog.filter((e) => e.uid === uid && e.heroId === hero && e.caseId !== exceptId).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
const nextOrder = (uid, hero) => Math.floor(Math.max(0, ...heroCases(uid, hero).map((e) => e.order ?? 0))) + 1;

function fillHeroSelect() {
  const uni = S.unis[S.uid];
  const sel = $('#hero');
  sel.innerHTML = (uni?.heroes || [])
    .map((h) => `<option value="${esc(h.character)}">${esc(heroName(uni, h.character))}${h.playable ? '' : ' (hidden)'}</option>`)
    .join('');
  sel.value = S.caseData?.hero || '';
}

// ------------------------------------------------------------------ rendering: inspector
const field = (label, inner, cls = '') => `<label class="f ${cls}"><span>${esc(label)}</span>${inner}</label>`;
const input = (bind, val, extra = '') => `<input data-bind="${bind}" value="${esc(val)}" ${extra}/>`;
const area = (bind, val, rows = 3, extra = '') => `<textarea data-bind="${bind}" rows="${rows}" ${extra}>${esc(val)}</textarea>`;
const select = (bind, val, list, extra = '') =>
  `<select data-bind="${bind}" ${extra}>${list.map(([v, l]) => `<option value="${esc(v)}" ${v === val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;

function imagePaths() {
  const set = new Set(allFrames(S.caseData).map((f) => f.image).filter(Boolean));
  for (const p of S.files.keys()) set.add(p);
  for (const e of S.catalog) for (const p of e.images) set.add(p);
  return [...set];
}

function renderInspector() {
  const tabs = `<div class="tabs">
    <button class="tab ${S.tab === 'slide' ? 'is-on' : ''}" data-act="tab" data-tab="slide">Слайд</button>
    <button class="tab ${S.tab === 'case' ? 'is-on' : ''}" data-act="tab" data-tab="case">История и ответы</button>
  </div>`;
  elInsp.innerHTML = tabs + (S.tab === 'slide' ? slideTab() : caseTab());
}

function slideTab() {
  const f = curFrame();
  const s = S.sel;
  const c = S.caseData;
  const where =
    s.kind === 'story'
      ? `Кадр истории ${s.i + 1} из ${c.frames.length}`
      : s.kind === 'key'
        ? 'Ключевой момент'
        : `Ответ ${LETTERS[s.o]} · итог ${s.j + 1}`;

  let actions = '';
  if (s.kind === 'story') {
    actions = `<button class="btn btn--small" data-act="move-frame" data-d="-1" ${s.i === 0 ? 'disabled' : ''}>↑ Раньше</button>
      <button class="btn btn--small" data-act="move-frame" data-d="1" ${s.i === c.frames.length - 1 ? 'disabled' : ''}>↓ Позже</button>
      <button class="btn btn--small" data-act="dup-frame">Копия</button>
      <button class="btn btn--small btn--danger" data-act="del-frame" ${c.frames.length < 2 ? 'disabled' : ''}>Удалить</button>`;
  } else if (s.kind === 'out') {
    const n = c.choice.options[s.o].frames.length;
    actions = `<button class="btn btn--small" data-act="dup-frame" ${n >= 2 ? 'disabled' : ''}>Копия</button>
      <button class="btn btn--small btn--danger" data-act="del-frame" ${n < 2 ? 'disabled' : ''}>Удалить</button>`;
  }

  const bubbles = (f.bubbles || [])
    .map((b, i) => {
      const who = b.who ? S.uni.characters[b.who] : null;
      const txt = getLoc(b.text) || '(empty)';
      return `<button class="bli ${S.bi === i ? 'is-on' : ''}" data-act="sel-bubble" data-i="${i}">
        <span class="bli__n">${i + 1}</span><span class="bli__t">${esc(who ? who.name && getLoc(who.name) + ': ' : '')}${esc(txt)}</span><span class="bli__k">${esc(b.type || 'speech')}</span></button>`;
    })
    .join('');

  return `
  <h2 class="ed__h">${esc(where)}</h2>
  <div class="actions">${actions}</div>

  <h3 class="ed__h3">Картинка</h3>
  ${field('Файл картинки (путь внутри папки мира)', input('frame.image', f.image, 'list="imgs" placeholder="images/my-frame.png" spellcheck="false"'))}
  <datalist id="imgs">${imagePaths().map((p) => `<option value="${esc(p)}">`).join('')}</datalist>
  <button class="btn btn--small" data-act="pick-image">Выбрать файл…</button>
  ${field('Описание картинки (для незрячих)', input('frame.alt', getLoc(f.alt)))}
  ${field('Подпись (рамка с текстом)', area('frame.caption', getLoc(f.caption), 2))}
  ${field('Где подпись', select('frame.captionPos', f.captionPos || 'top', [['top', 'Сверху слева'], ['top-right', 'Сверху справа'], ['bottom', 'Снизу слева']]))}
  ${field('Скачок во времени перед слайдом (чёрная карточка, напр. «Через неделю…»; пусто = нет)', input('frame.timeJump', getLoc(f.timeJump), 'placeholder="Через неделю…"'))}

  <h3 class="ed__h3">Реплики <small>(сверху вниз = порядок появления)</small></h3>
  <div class="blist">${bubbles || '<p class="muted">На этом слайде пока нет реплик.</p>'}</div>
  <div class="actions">
    <button class="btn btn--small" data-act="add-bubble" data-type="speech">+ Реплика</button>
    <button class="btn btn--small" data-act="add-bubble" data-type="thought">+ Мысль</button>
    <button class="btn btn--small" data-act="add-bubble" data-type="sfx">+ Звук</button>
  </div>
  ${S.bi != null ? bubbleForm(f.bubbles[S.bi]) : ''}
  ${s.kind === 'key' ? '' : shotsForm(f)}`;
}

function shotsForm(f) {
  const lines = [['', '(без новой реплики)'], ...(f.bubbles || []).map((b, i) => [String(i), `Реплика ${i + 1}: ${getLoc(b.text).slice(0, 28)}`])];
  const rows = (f.shots || [])
    .map(
      (r, k) => `<div class="shotrow ${S.si === k ? 'is-on' : ''}">
        <button class="bli__n" data-act="sel-shot" data-i="${k}" style="background:${SHOT_COLORS[k % SHOT_COLORS.length]};color:#fff">${k + 1}</button>
        ${select(`shot.line.${k}`, r.line != null ? String(r.line) : '', lines)}
        <button class="btn btn--small" data-act="shot-move" data-i="${k}" data-d="-1" ${k === 0 ? 'disabled' : ''} title="Раньше">↑</button>
        <button class="btn btn--small" data-act="shot-move" data-i="${k}" data-d="1" ${k === f.shots.length - 1 ? 'disabled' : ''} title="Позже">↓</button>
        <button class="btn btn--small btn--danger" data-act="del-shot" data-i="${k}" title="Удалить">✕</button>
      </div>`,
    )
    .join('');
  return `<h3 class="ed__h3">Приближение <small>(по желанию: читатель нажимает — весь кадр → 1 → 2 … → весь кадр)</small></h3>
  <div class="shots">${rows || '<p class="muted">Без приближения: слайд показывается целиком.</p>'}</div>
  <div class="actions">
    <button class="btn btn--small" data-act="add-shot">+ План приближения</button>
    ${f.shots?.length ? '<button class="btn btn--small" data-act="clear-shots">Убрать все</button>' : ''}
  </div>`;
}

function bubbleForm(b) {
  const sfx = b.type === 'sfx';
  const chars = [['', '(никто)'], ...Object.entries(S.uni.characters).map(([k, c]) => [k, getLoc(c.name)])];
  return `<fieldset class="bform">
    <legend>Реплика ${S.bi + 1}</legend>
    ${field('Текст', area('b.text', getLoc(b.text), 3))}
    <div class="row">
      ${field('Вид', select('b.type', b.type || 'speech', BUBBLE_TYPES))}
      ${sfx ? '' : field('Кто говорит', select('b.who', b.who || '', chars))}
    </div>
    <div class="row">
      ${sfx ? '' : field('Хвостик', select('b.tail', b.tail || 'down', TAILS))}
      ${field('Макс. ширина %', input('b.width', b.width ?? '', 'type="number" min="10" max="90" step="1" placeholder="34"'))}
    </div>
    <div class="row">
      ${field('X % (центр)', input('b.x', b.x ?? 50, 'type="number" min="0" max="100" step="0.5"'))}
      ${field('Y % (центр)', input('b.y', b.y ?? 20, 'type="number" min="0" max="100" step="0.5"'))}
    </div>
    <div class="row">
      ${field('Размер текста', select('b.size', b.size || 'm', [['s', 'Мелкий'], ['m', 'Обычный'], ['l', 'Крупный'], ['xl', 'Огромный']]))}
    </div>
    <div class="row row--chk">
      <label class="chk"><input type="checkbox" data-bind="b.bold" ${b.bold ? 'checked' : ''}/> Жирный</label>
      <label class="chk"><input type="checkbox" data-bind="b.italic" ${b.italic ? 'checked' : ''}/> Курсив</label>
      ${sfx ? '' : `<label class="chk"><input type="checkbox" data-bind="b.ink" ${b.ink ? 'checked' : ''}/> Чёрный пузырь, белый текст</label>`}
    </div>
    ${sfx || !b.who ? '' : `<label class="chk"><input type="checkbox" data-bind="b.showName" ${b.showName === false ? '' : 'checked'}/> Показывать имя говорящего</label>`}
    <div class="actions">
      <button class="btn btn--small" data-act="bub-move" data-d="-1" ${S.bi === 0 ? 'disabled' : ''}>↑ Раньше</button>
      <button class="btn btn--small" data-act="bub-move" data-d="1" ${S.bi === curFrame().bubbles.length - 1 ? 'disabled' : ''}>↓ Позже</button>
      <button class="btn btn--small" data-act="dup-bubble">Копия</button>
      <button class="btn btn--small btn--danger" data-act="del-bubble">Удалить</button>
    </div>
  </fieldset>`;
}

function caseTab() {
  const c = S.caseData;
  const opts = c.choice.options
    .map(
      (o, i) => `<fieldset class="bform">
      <legend>Option ${LETTERS[i]} ${o.best ? '★ best' : ''}</legend>
      ${field('Текст ответа (на что нажимает игрок)', area(`opt.label.${i}`, getLoc(o.label), 2))}
      <div class="row">
        ${field('Короткий id', input(`opt.id.${i}`, o.id, 'spellcheck="false"'))}
        <label class="chk chk--best"><input type="radio" name="best" data-bind="opt.best.${i}" ${o.best ? 'checked' : ''}/> Это лучший ответ</label>
      </div>
      ${field('Объяснение после этого выбора', area(`opt.explanation.${i}`, getLoc(o.explanation), 6))}
      <div class="actions">
        <button class="btn btn--small" data-act="edit-option-slides" data-o="${i}">Изменить кадры итога (${o.frames.length})</button>
        <button class="btn btn--small btn--danger" data-act="del-option" data-o="${i}" ${c.choice.options.length <= 2 ? 'disabled' : ''}>Удалить ответ</button>
      </div>
    </fieldset>`,
    )
    .join('');
  return `
  <h2 class="ed__h">История</h2>
  ${field('id истории (имя файла: латиница и дефисы)', input('case.id', c.id, 'spellcheck="false"'))}
  ${field(`Место в списке героя ${heroName(S.uni, c.hero)} (1 = первая; 2.5 встанет между 2 и 3)`, input('case.order', c.order ?? '', 'type="number" step="any" min="0"'))}
  ${(() => {
    const others = heroCases(S.uid, c.hero);
    return others.length
      ? `<p class="muted">Уже есть: ${others.map((e) => `${e.order ?? '–'} · ${esc(e.title)}`).join(' &nbsp;|&nbsp; ')}</p>`
      : `<p class="muted">${esc(heroName(S.uni, c.hero))} — других историй пока нет.</p>`;
  })()}
  ${field('Название', input('case.title', getLoc(c.title)))}
  ${field('Краткое описание (видно в карусели)', area('case.summary', getLoc(c.summary), 2))}
  ${field('Обложка (по желанию; иначе первый кадр)', input('case.cover', c.cover || '', 'list="imgs" spellcheck="false"'))}
  ${field('Вопрос в ключевой момент', area('case.prompt', getLoc(c.choice.prompt), 2, 'placeholder="Что делать герою?"'))}
  ${field('Вывод (после лучшего ответа)', area('case.takeaway', getLoc(c.takeaway), 3))}
  <h2 class="ed__h">Варианты ответа <small>(от 2 до 4, ровно один лучший)</small></h2>
  ${opts}
  <div class="actions"><button class="btn btn--small" data-act="add-option" ${c.choice.options.length >= 4 ? 'disabled' : ''}>+ Добавить ответ</button></div>`;
}

function renderAll() {
  ensureSel();
  renderList();
  renderCanvas();
  renderInspector();
}

// ------------------------------------------------------------------ editing: input binding
function applyBind(el) {
  const key = el.dataset.bind;
  const c = S.caseData;
  const f = curFrame();
  const b = S.bi != null ? f.bubbles[S.bi] : null;
  const v = el.type === 'checkbox' ? el.checked : el.value;
  const parts = key.split('.');
  let refresh = 'canvas+list';
  if (parts[0] === 'frame') {
    if (parts[1] === 'image') f.image = v.trim();
    else if (parts[1] === 'alt') setLoc(f, 'alt', v);
    else if (parts[1] === 'caption') setLoc(f, 'caption', v);
    else if (parts[1] === 'captionPos') f.captionPos = v;
    else if (parts[1] === 'timeJump') setLoc(f, 'timeJump', v);
  } else if (parts[0] === 'b' && b) {
    const k = parts[1];
    if (k === 'text') setLoc(b, 'text', v);
    else if (k === 'type') {
      b.type = v;
      if (v === 'sfx') {
        delete b.who;
        delete b.tail;
      } else if (!b.tail) b.tail = 'down';
      refresh = 'all';
    } else if (k === 'who') {
      if (v) b.who = v;
      else delete b.who;
      refresh = 'all';
    } else if (k === 'tail') b.tail = v;
    else if (k === 'width') {
      if (v === '') delete b.width;
      else b.width = clamp(Number(v) || 34, 10, 90);
    } else if (k === 'x') b.x = clamp(Number(v) || 0, 0, 100);
    else if (k === 'y') b.y = clamp(Number(v) || 0, 0, 100);
    else if (k === 'size') {
      if (v === 'm') delete b.size;
      else b.size = v;
    } else if (k === 'bold' || k === 'italic' || k === 'ink') {
      if (v) b[k] = true;
      else delete b[k];
    } else if (k === 'showName') {
      if (v) delete b.showName;
      else b.showName = false;
    }
  } else if (parts[0] === 'shot') {
    const r = f.shots?.[Number(parts[2])];
    if (!r) return;
    if (v === '') delete r.line;
    else r.line = Number(v);
  } else if (parts[0] === 'case') {
    const k = parts[1];
    if (k === 'id') c.id = v.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    else if (k === 'order') {
      if (v === '' || Number.isNaN(Number(v))) delete c.order;
      else c.order = Number(v);
    } else if (k === 'title') setLoc(c, 'title', v);
    else if (k === 'summary') setLoc(c, 'summary', v);
    else if (k === 'cover') {
      if (v.trim()) c.cover = v.trim();
      else delete c.cover;
    } else if (k === 'prompt') setLoc(c.choice, 'prompt', v);
    else if (k === 'takeaway') setLoc(c, 'takeaway', v);
    refresh = 'none';
  } else if (parts[0] === 'opt') {
    const k = parts[1];
    const i = Number(parts[2]);
    const o = c.choice.options[i];
    if (!o) return;
    if (k === 'label') setLoc(o, 'label', v);
    else if (k === 'explanation') setLoc(o, 'explanation', v);
    else if (k === 'id') o.id = v.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    else if (k === 'best') {
      c.choice.options.forEach((x, n) => (x.best = n === i));
      refresh = 'list+insp';
    }
    if (refresh === 'canvas+list') refresh = 'list';
  }
  markDirty();
  if (refresh.includes('all')) renderAll();
  else {
    if (refresh.includes('list')) renderList();
    if (refresh.includes('canvas')) renderCanvas();
    if (refresh.includes('insp')) renderInspector();
  }
  if (parts[0] === 'b' && parts[1] === 'tail') renderCanvas();
  return refresh;
}

elInsp.addEventListener('input', (e) => {
  const el = e.target;
  if (!el.dataset.bind) return;
  if (el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'radio') return; // handled on change
  if (el.dataset.bind === 'frame.image') return; // wait until the path is finished
  applyBind(el);
});
elInsp.addEventListener('change', (e) => {
  const el = e.target;
  if (!el.dataset.bind) return;
  const refresh = applyBind(el);
  if (el.dataset.bind === 'frame.image') {
    renderAll();
  } else if (refresh !== 'all' && (el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'radio')) {
    renderInspector();
  }
});

// ------------------------------------------------------------------ editing: structure + buttons
function selectBubble(i) {
  S.bi = i;
  S.si = null;
  S.tab = 'slide';
  markSelected();
  renderInspector();
}

function addBubble(type) {
  const f = curFrame();
  f.bubbles = f.bubbles || [];
  const n = f.bubbles.length;
  const b =
    type === 'sfx'
      ? { type: 'sfx', text: 'БАМ!', x: 50, y: clamp(40 + n * 6, 0, 100) }
      : { type, who: defaultWho(), text: type === 'thought' ? 'Мысль…' : 'Текст реплики', x: clamp(30 + n * 12, 5, 95), y: clamp(20 + n * 10, 5, 95), tail: 'down' };
  f.bubbles.push(b);
  S.bi = f.bubbles.length - 1;
  markDirty();
  renderList();
  renderCanvas();
  renderInspector();
}

const actions = {
  tab(el) {
    S.tab = el.dataset.tab;
    renderInspector();
  },
  sel(el) {
    const d = el.dataset;
    S.sel = { kind: d.kind, i: Number(d.i), o: Number(d.o), j: Number(d.j) };
    S.bi = null;
    S.si = null;
    S.tab = 'slide';
    renderAll();
  },
  'add-story'() {
    S.caseData.frames.push(blankFrame());
    S.sel = { kind: 'story', i: S.caseData.frames.length - 1, o: 0, j: 0 };
    S.bi = null;
    S.tab = 'slide';
    markDirty();
    renderAll();
  },
  'add-out'(el) {
    const o = Number(el.dataset.o);
    const opt = S.caseData.choice.options[o];
    if (opt.frames.length >= 2) return;
    opt.frames.push(blankFrame());
    S.sel = { kind: 'out', i: 0, o, j: opt.frames.length - 1 };
    S.bi = null;
    S.tab = 'slide';
    markDirty();
    renderAll();
  },
  'move-frame'(el) {
    const d = Number(el.dataset.d);
    const a = S.caseData.frames;
    const i = S.sel.i;
    const k = i + d;
    if (k < 0 || k >= a.length) return;
    [a[i], a[k]] = [a[k], a[i]];
    S.sel.i = k;
    markDirty();
    renderAll();
  },
  'dup-frame'() {
    const s = S.sel;
    const copy = structuredClone(curFrame());
    if (s.kind === 'story') {
      S.caseData.frames.splice(s.i + 1, 0, copy);
      s.i++;
    } else if (s.kind === 'out') {
      const fr = S.caseData.choice.options[s.o].frames;
      if (fr.length >= 2) return;
      fr.splice(s.j + 1, 0, copy);
      s.j++;
    } else return;
    S.bi = null;
    markDirty();
    renderAll();
  },
  'del-frame'() {
    const s = S.sel;
    if (!confirm('Удалить этот кадр?')) return;
    if (s.kind === 'story' && S.caseData.frames.length > 1) S.caseData.frames.splice(s.i, 1);
    else if (s.kind === 'out' && S.caseData.choice.options[s.o].frames.length > 1) S.caseData.choice.options[s.o].frames.splice(s.j, 1);
    else return;
    S.bi = null;
    markDirty();
    renderAll();
  },
  'sel-bubble'(el) {
    selectBubble(Number(el.dataset.i));
  },
  'add-bubble'(el) {
    addBubble(el.dataset.type);
  },
  'dup-bubble'() {
    const f = curFrame();
    const b = structuredClone(f.bubbles[S.bi]);
    b.x = clamp((b.x ?? 50) + 4, 0, 100);
    b.y = clamp((b.y ?? 20) + 8, 0, 100);
    f.bubbles.splice(S.bi + 1, 0, b);
    const at = S.bi + 1;
    remapShotLines(f, (n) => (n >= at ? n + 1 : n));
    S.bi++;
    markDirty();
    renderList();
    renderCanvas();
    renderInspector();
  },
  'del-bubble'() {
    delBubble();
  },
  'add-shot'() {
    const f = curFrame();
    f.shots = f.shots || [];
    const n = f.shots.length;
    const r = { x: clamp(10 + n * 8, 0, 40), y: clamp(10 + n * 8, 0, 40), w: 60 };
    fitShot(r);
    f.shots.push(r);
    S.si = n;
    markDirty();
    renderCanvas();
    renderInspector();
  },
  'sel-shot'(el) {
    S.si = Number(el.dataset.i);
    S.bi = null;
    markSelected();
    renderInspector();
  },
  'shot-move'(el) {
    const f = curFrame();
    const i = Number(el.dataset.i);
    const k = i + Number(el.dataset.d);
    if (k < 0 || k >= f.shots.length) return;
    [f.shots[i], f.shots[k]] = [f.shots[k], f.shots[i]];
    S.si = k;
    markDirty();
    renderCanvas();
    renderInspector();
  },
  'del-shot'(el) {
    const f = curFrame();
    f.shots.splice(Number(el.dataset.i), 1);
    if (!f.shots.length) delete f.shots;
    S.si = null;
    markDirty();
    renderCanvas();
    renderInspector();
  },
  'clear-shots'() {
    if (!confirm('Убрать все планы приближения с этого слайда?')) return;
    delete curFrame().shots;
    S.si = null;
    markDirty();
    renderCanvas();
    renderInspector();
  },
  'bub-move'(el) {
    const f = curFrame();
    const d = Number(el.dataset.d);
    const k = S.bi + d;
    if (k < 0 || k >= f.bubbles.length) return;
    [f.bubbles[S.bi], f.bubbles[k]] = [f.bubbles[k], f.bubbles[S.bi]];
    const a = S.bi;
    remapShotLines(f, (n) => (n === a ? k : n === k ? a : n));
    S.bi = k;
    markDirty();
    renderCanvas();
    renderInspector();
  },
  'pick-image'() {
    $('#imgfile').click();
  },
  'add-option'() {
    const o = S.caseData.choice.options;
    if (o.length >= 4) return;
    let n = o.length + 1;
    while (o.some((x) => x.id === `option-${n}`)) n++;
    o.push(blankOption(`option-${n}`));
    markDirty();
    renderAll();
  },
  'del-option'(el) {
    const o = S.caseData.choice.options;
    if (o.length <= 2) return;
    if (!confirm('Удалить этот вариант ответа и его кадры итога?')) return;
    o.splice(Number(el.dataset.o), 1);
    markDirty();
    renderAll();
  },
  'edit-option-slides'(el) {
    S.sel = { kind: 'out', i: 0, o: Number(el.dataset.o), j: 0 };
    S.bi = null;
    S.tab = 'slide';
    renderAll();
  },
  new() {
    if (!discardOk()) return;
    startNew();
  },
  import() {
    if (!discardOk()) return;
    $('#jsonfile').click();
  },
  export() {
    openExport();
  },
  preview() {
    openPreview();
  },
  close() {
    elDlg.close();
  },
  'discard-draft'() {
    localStorage.removeItem(DRAFT_KEY);
    notice('');
  },
};

/** After bubbles are reordered/removed, keep each zoom shot on the same line. map(oldIndex) -> newIndex or null */
function remapShotLines(f, map) {
  (f.shots || []).forEach((r) => {
    if (r.line == null) return;
    const n = map(r.line);
    if (n == null) delete r.line;
    else r.line = n;
  });
}

function delBubble() {
  const f = curFrame();
  if (S.bi == null) return;
  const gone = S.bi;
  f.bubbles.splice(gone, 1);
  remapShotLines(f, (k) => (k === gone ? null : k > gone ? k - 1 : k));
  S.bi = null;
  markDirty();
  renderList();
  renderCanvas();
  renderInspector();
}

root.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.act];
  if (fn) fn(el);
});

const discardOk = () => !S.dirty || confirm('Есть несохранённые изменения. Выбросить их?');

// ------------------------------------------------------------------ dragging bubbles
elCanvas.addEventListener('pointerdown', (e) => {
  const grip = e.target.closest('[data-shot-move], [data-shot-size]');
  if (grip) {
    e.preventDefault();
    const sEl = grip.closest('.shot');
    const i = Number(sEl.dataset.si);
    const r = curFrame().shots[i];
    if (S.si !== i) {
      S.si = i;
      S.bi = null;
      markSelected();
      renderInspector();
    }
    const rect = $('.frame', elCanvas).getBoundingClientRect();
    const start = { px: e.clientX, py: e.clientY, x: r.x, y: r.y, w: r.w };
    const resize = grip.hasAttribute('data-shot-size');
    let moved = false;
    grip.setPointerCapture(e.pointerId);
    let lastS = null;
    let rafS = 0;
    const move = (ev) => {
      lastS = ev;
      if (!rafS) rafS = requestAnimationFrame(applyS);
    };
    const applyS = () => {
      rafS = 0;
      const ev = lastS;
      if (!ev) return;
      const dx = ((ev.clientX - start.px) / rect.width) * 100;
      const dy = ((ev.clientY - start.py) / rect.height) * 100;
      if (resize) {
        r.w = start.w + Math.max(dx, dy);
        r.x = start.x;
        r.y = start.y;
      } else {
        r.x = start.x + dx;
        r.y = start.y + dy;
      }
      fitShot(r);
      moved = true;
      Object.assign(sEl.style, { left: r.x + '%', top: r.y + '%', width: r.w + '%', height: r.w + '%' });
    };
    const up = () => {
      if (rafS) cancelAnimationFrame(rafS);
      applyS();
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', up);
      grip.removeEventListener('pointercancel', up);
      if (moved) markDirty();
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up);
    grip.addEventListener('pointercancel', up);
    return;
  }
  const bEl = e.target.closest('.bubble');
  if (!bEl) {
    if (S.bi != null && e.target.closest('.canvas__inner')) {
      S.bi = null;
      markSelected();
      renderInspector();
    }
    return;
  }
  e.preventDefault();
  const f = curFrame();
  const i = Number(bEl.dataset.bi);
  const b = f.bubbles[i];
  if (!b) return;
  if (S.bi !== i) selectBubble(i);
  const fr = $('.frame', elCanvas);
  const rect = fr.getBoundingClientRect();
  const start = { px: e.clientX, py: e.clientY, x: b.x ?? 50, y: b.y ?? 20 };
  let moved = false;
  bEl.setPointerCapture(e.pointerId);
  bEl.classList.add('is-dragging');
  // Pointer events can fire hundreds of times a second: apply at most one
  // update per screen refresh, and re-fit only the bubble being dragged.
  let last = null;
  let raf = 0;
  const apply = () => {
    raf = 0;
    if (!last) return;
    const nx = round1(clamp(start.x + ((last.clientX - start.px) / rect.width) * 100, 0, 100));
    const ny = round1(clamp(start.y + ((last.clientY - start.py) / rect.height) * 100, 0, 100));
    if (nx === b.x && ny === b.y) return;
    moved = true;
    b.x = nx;
    b.y = ny;
    bEl.style.setProperty('--x', nx);
    bEl.style.setProperty('--y', ny);
    fitBubbles(elCanvas, bEl);
  };
  const move = (ev) => {
    last = ev;
    if (!raf) raf = requestAnimationFrame(apply);
  };
  const up = () => {
    if (raf) cancelAnimationFrame(raf);
    apply();
    syncXY(b);
    bEl.removeEventListener('pointermove', move);
    bEl.removeEventListener('pointerup', up);
    bEl.removeEventListener('pointercancel', up);
    bEl.classList.remove('is-dragging');
    if (moved) markDirty();
  };
  bEl.addEventListener('pointermove', move);
  bEl.addEventListener('pointerup', up);
  bEl.addEventListener('pointercancel', up);
});

function syncXY(b) {
  const x = $('[data-bind="b.x"]', elInsp);
  const y = $('[data-bind="b.y"]', elInsp);
  if (x) x.value = b.x;
  if (y) y.value = b.y;
}

document.addEventListener('keydown', (e) => {
  if (elDlg.open) return;
  const t = e.target;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
  const dirS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (S.bi == null && S.si != null && curFrame().shots?.[S.si]) {
    const r = curFrame().shots[S.si];
    if (dirS) {
      e.preventDefault();
      const st = e.shiftKey ? 2 : 0.5;
      r.x += dirS[0] * st;
      r.y += dirS[1] * st;
      fitShot(r);
      const el = $(`.shot[data-si="${S.si}"]`, elCanvas);
      if (el) Object.assign(el.style, { left: r.x + '%', top: r.y + '%' });
      markDirty();
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      actions['del-shot']({ dataset: { i: S.si } });
    } else if (e.key === 'Escape') {
      S.si = null;
      markSelected();
      renderInspector();
    }
    return;
  }
  if (S.bi == null) return;
  const b = curFrame().bubbles[S.bi];
  if (!b) return;
  const step = e.shiftKey ? 2 : 0.5;
  const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (dir) {
    e.preventDefault();
    b.x = round1(clamp((b.x ?? 50) + dir[0] * step, 0, 100));
    b.y = round1(clamp((b.y ?? 20) + dir[1] * step, 0, 100));
    const el = $(`.bubble[data-bi="${S.bi}"]`, elCanvas);
    el?.style.setProperty('--x', b.x);
    el?.style.setProperty('--y', b.y);
    fitBubbles(elCanvas);
    syncXY(b);
    markDirty();
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    delBubble();
  } else if (e.key === 'Escape') {
    S.bi = null;
    markSelected();
    renderInspector();
  }
});

// ------------------------------------------------------------------ pictures
function sanitizeName(name) {
  const dot = name.lastIndexOf('.');
  const base = (dot > 0 ? name.slice(0, dot) : name).replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'frame';
  const ext = (dot > 0 ? name.slice(dot) : '.png').toLowerCase().replace(/[^a-z0-9.]/g, '');
  return base + ext;
}

function useImageFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    alert('Выбери файл картинки (PNG, JPG, WebP или SVG).');
    return;
  }
  const name = sanitizeName(file.name);
  const path = `images/${name}`;
  const prev = S.files.get(path);
  if (prev) URL.revokeObjectURL(prev.url);
  S.files.set(path, { file, name, url: URL.createObjectURL(file) });
  curFrame().image = path;
  markDirty();
  renderAll();
}

$('#imgfile').addEventListener('change', (e) => {
  useImageFile(e.target.files[0]);
  e.target.value = '';
});

elCanvas.addEventListener('dragover', (e) => {
  if (e.dataTransfer?.types?.includes('Files')) {
    e.preventDefault();
    $('.canvas__inner', elCanvas)?.classList.add('is-drop');
  }
});
elCanvas.addEventListener('dragleave', () => $('.canvas__inner', elCanvas)?.classList.remove('is-drop'));
elCanvas.addEventListener('drop', (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (!file) return;
  e.preventDefault();
  $('.canvas__inner', elCanvas)?.classList.remove('is-drop');
  useImageFile(file);
});
// a file dropped outside the frame must not navigate the page away
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => e.preventDefault());

// ------------------------------------------------------------------ opening cases
function setCase(uid, heroId, data, key = '') {
  S.uid = uid;
  S.uni = S.unis[uid];
  const valid = (h) => h && S.uni.heroes.some((x) => x.character === h);
  data.hero = valid(data.hero) ? data.hero : valid(heroId) ? heroId : S.uni.heroes.find((h) => h.playable)?.character || S.uni.heroes[0]?.character || null;
  S.heroId = data.hero;
  S.caseData = data;
  S.currentKey = key;
  S.sel = { kind: 'story', i: 0, o: 0, j: 0 };
  S.bi = null;
  S.tab = 'slide';
  data.choice = data.choice || { frame: blankFrame(), prompt: '', options: [] };
  data.frames = data.frames?.length ? data.frames : [blankFrame()];
  for (const o of data.choice.options) o.frames = o.frames?.length ? o.frames : [blankFrame()];
  $('#uni').value = uid;
  fillOpen();
  fillHeroSelect();
  $('#open').value = key;
  renderAll();
}

async function openEntry(key) {
  const e = S.catalog.find((x) => x.key === key);
  if (!e) return;
  const data = structuredClone(await loadCase(S.unis[e.uid], e.caseId));
  setCase(e.uid, e.heroId, data, key);
  markClean();
}

function startNew() {
  const uni = S.unis[S.uid];
  const hero = uni.heroes.some((h) => h.character === S.heroId) ? S.heroId : uni.heroes.find((h) => h.playable)?.character || uni.heroes[0]?.character || null;
  setCase(S.uid, hero, blankCase(hero, nextOrder(S.uid, hero)), '');
  markClean();
}

// moving the open case to another hero puts it at the end of that hero's list
$('#hero').addEventListener('change', (e) => {
  const c = S.caseData;
  c.hero = e.target.value;
  S.heroId = c.hero;
  c.order = nextOrder(S.uid, c.hero);
  markDirty();
  renderAll();
});

$('#open').addEventListener('change', async (e) => {
  const key = e.target.value;
  if (!key) return;
  if (!discardOk()) {
    e.target.value = S.currentKey;
    return;
  }
  await openEntry(key);
});

$('#uni').addEventListener('change', (e) => {
  if (!discardOk()) {
    e.target.value = S.uid;
    return;
  }
  S.uid = e.target.value;
  S.heroId = null;
  startNew();
});

$('#jsonfile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.frames) || !data.choice || !Array.isArray(data.choice.options)) throw new Error('Это не похоже на файл истории (нужны «frames» и «choice.options»).');
    setCase(S.uid, S.heroId, data, '');
    markDirty();
  } catch (err) {
    alert('Не удалось открыть файл: ' + err.message);
  }
});

function fillOpen() {
  const uni = S.unis[S.uid];
  const items = S.catalog.filter((e) => e.uid === S.uid);
  const groups = [...new Set(items.map((e) => e.heroId))];
  $('#open').innerHTML =
    `<option value="">— new / imported —</option>` +
    groups
      .map(
        (h) =>
          `<optgroup label="${esc(heroName(uni, h))}">${items
            .filter((e) => e.heroId === h)
            .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
            .map((e) => `<option value="${esc(e.key)}">${e.order != null ? esc(String(e.order)) + '. ' : ''}${esc(e.title)}</option>`)
            .join('')}</optgroup>`,
      )
      .join('');
}

// ------------------------------------------------------------------ export
const IMG_EXT = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

function clean(src) {
  const c = structuredClone(src);
  const cf = (f) => {
    if (!getLoc(f.caption)) {
      delete f.caption;
      delete f.captionPos;
    } else if (f.captionPos === 'top') delete f.captionPos;
    if (!getLoc(f.alt)) delete f.alt;
    if (!getLoc(f.timeJump)) delete f.timeJump;
    if (f.shots?.length) {
      f.shots = f.shots.map((r) => {
        const o = { x: round1(r.x), y: round1(r.y), w: round1(r.w) };
        if (r.line != null && f.bubbles?.[r.line]) o.line = r.line;
        return o;
      });
    } else delete f.shots;
    f.bubbles = (f.bubbles || []).map((b) => {
      const x = { type: b.type || 'speech' };
      if (x.type !== 'sfx' && b.who) x.who = b.who;
      x.text = b.text;
      x.x = b.x ?? 50;
      x.y = b.y ?? 20;
      if (x.type !== 'sfx') x.tail = b.tail || 'down';
      if (b.width) x.width = b.width;
      if (b.showName === false) x.showName = false;
      if (b.size) x.size = b.size;
      if (b.bold) x.bold = true;
      if (b.italic) x.italic = true;
      if (b.ink && x.type !== 'sfx') x.ink = true;
      return x;
    });
    return f;
  };
  c.frames.forEach(cf);
  cf(c.choice.frame);
  if (!getLoc(c.choice.prompt)) delete c.choice.prompt;
  if (!c.cover) delete c.cover;
  if (!getLoc(c.takeaway)) delete c.takeaway;
  c.choice.options.forEach((o) => o.frames.forEach(cf));
  // keep the usual key order: id, title, summary, cover, frames, choice, takeaway
  const { id, hero, order, title, summary, cover, frames, choice, takeaway, ...rest } = c;
  const ordered = { id };
  if (hero) ordered.hero = hero;
  if (order != null) ordered.order = order;
  Object.assign(ordered, { title, summary });
  if (cover) ordered.cover = cover;
  Object.assign(ordered, { frames, choice });
  if (takeaway) ordered.takeaway = takeaway;
  return Object.assign(ordered, rest);
}

function problems(c) {
  const p = [];
  if (!c.id) p.push('У истории нет id.');
  if (!c.hero) p.push('Выбери героя наверху (Герой).');
  if (!getLoc(c.title)) p.push('У истории нет названия.');
  if (!getLoc(c.summary)) p.push('У истории нет краткого описания.');
  const checkFrame = (f, where) => {
    if (!f.image) p.push(`${where}: no picture.`);
    else if (!IMG_EXT.test(f.image)) p.push(`${where}: “${f.image}” не похоже на имя файла картинки.`);
    (f.bubbles || []).forEach((b, i) => {
      if (!getLoc(b.text).trim()) p.push(`${where}, реплика ${i + 1}: пустой текст.`);
    });
  };
  c.frames.forEach((f, i) => checkFrame(f, `Кадр истории ${i + 1}`));
  checkFrame(c.choice.frame, 'Ключевой момент');
  const opts = c.choice.options;
  if (opts.length < 2 || opts.length > 4) p.push(`Нужно от 2 до 4 вариантов ответа (сейчас ${opts.length}).`);
  const best = opts.filter((o) => o.best).length;
  if (best !== 1) p.push(`Лучшим должен быть ровно один ответ (сейчас ${best}).`);
  const ids = new Set();
  opts.forEach((o, i) => {
    const w = `Ответ ${LETTERS[i]}`;
    if (!o.id) p.push(`${w}: no id.`);
    if (ids.has(o.id)) p.push(`${w}: id “${o.id}” встречается дважды.`);
    ids.add(o.id);
    if (!getLoc(o.label)) p.push(`${w}: нет текста ответа.`);
    if (!getLoc(o.explanation)) p.push(`${w}: no explanation.`);
    o.frames.forEach((f, j) => checkFrame(f, `${w}, result ${j + 1}`));
  });
  return p;
}

function download(name, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ------------------------------------------------------------------ preview: play one slide like the reader sees it
function openPreview() {
  const f = curFrame();
  const plan = f.shots?.length ? [{ wide: true, start: true }, ...f.shots, { wide: true }] : [{ wide: true }];
  let step = 0;
  elDlg.innerHTML = `<div class="pv">
    <div class="pv__stage">${frameHtml(f, { chars: S.uni.characters, src: resolveSrc(f.image), camera: true })}</div>
    <div class="pv__bar">
      <button class="btn btn--small" data-pv="-1">← Назад</button>
      <span class="pv__step"></span>
      <button class="btn btn--small btn--primary" data-pv="1">Дальше →</button>
      <button class="btn btn--small" data-act="close">Закрыть (Esc)</button>
    </div>
  </div>`;
  const fr = $('.frame', elDlg);
  const cam = $('.cam', elDlg);
  fr.classList.add('revealed');
  const show = () => {
    const shot = plan[step];
    cam.style.transform = cameraTransform(shot.wide ? null : shot);
    let shown = -1;
    plan.slice(0, step + 1).forEach((p) => p.line != null && (shown = Math.max(shown, p.line)));
    const end = shot.wide && !shot.start;
    const all = plan.length === 1;
    $$('.cam > .bubble', elDlg).forEach((el, k) => {
      el.classList.toggle('is-hidden', !all && !end && k > shown);
      el.classList.toggle('is-dim', !all && !end && shot.line != null && k < shot.line);
    });
    $('.pv__step', elDlg).textContent =
      plan.length === 1 ? 'Весь кадр (без приближения)' : shot.start ? 'Начало: весь кадр' : shot.wide ? 'Конец: весь кадр' : `План ${step} из ${plan.length - 2}`;
    $('[data-pv="-1"]', elDlg).disabled = step === 0;
    $('[data-pv="1"]', elDlg).disabled = step === plan.length - 1;
    requestAnimationFrame(() => fitBubbles(elDlg));
  };
  const go = (d) => {
    step = clamp(step + d, 0, plan.length - 1);
    show();
  };
  $$('[data-pv]', elDlg).forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.pv))));
  fr.addEventListener('click', () => go(1));
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };
  document.addEventListener('keydown', onKey);
  elDlg.addEventListener('close', () => document.removeEventListener('keydown', onKey), { once: true });
  elDlg.classList.add('modal--pv');
  elDlg.addEventListener('close', () => elDlg.classList.remove('modal--pv'), { once: true });
  if (!elDlg.open) elDlg.showModal();
  show();
  $('img', elDlg).addEventListener('load', () => fitBubbles(elDlg), { once: true });
}

function openExport() {
  const c = clean(S.caseData);
  const json = JSON.stringify(c, null, 2) + '\n';
  const probs = problems(c);
  const used = new Set(allFrames(c).map((f) => f.image).concat(c.cover || []).filter(Boolean));
  const newFiles = [...S.files.entries()].filter(([p]) => used.has(p));
  const folder = S.uni.folder;
  const heroObj = S.uni.heroes.find((h) => h.character === c.hero);
  const name = heroName(S.uni, c.hero);
  const replacing = S.catalog.some((e) => e.uid === S.uid && e.caseId === c.id);

  elDlg.innerHTML = `<div class="modal__panel modal__panel--wide">
    <h2>Скачать файл истории</h2>
    ${
      probs.length
        ? `<div class="warnbox"><b>Исправь перед публикацией (иначе сборка сайта не примет файл):</b><ul>${probs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
        : '<p class="okbox">✔ Всё, что нужно сайту, заполнено.</p>'
    }
    <div class="actions">
      <button class="btn btn--primary" data-act-dl="json">Скачать ${esc(c.id || 'case')}.json</button>
      <button class="btn" data-act-dl="copy">Скопировать JSON</button>
      ${newFiles.length ? `<button class="btn" data-act-dl="images">Скачать новые картинки (${newFiles.length})</button>` : ''}
    </div>
    <h3 class="ed__h3">Потом, в папке проекта сайта</h3>
    <ol class="steps-list">
      <li>Положи файл истории в <code>app/public/content/${esc(folder)}/cases/</code></li>
      <li>${
        newFiles.length
          ? `Положи картинки в <code>app/public/content/${esc(folder)}/images/</code>: ${newFiles.map(([, v]) => `<code>${esc(v.name)}</code>`).join(', ')}`
          : 'Картинки: копировать нечего (все уже есть в папке images).'
      }</li>
      <li>Всё. Сайт сам находит все файлы в папке <code>cases</code>: эта история появится у героя <b>${esc(name)}</b> под номером ${esc(String(c.order ?? '(последней)'))}${replacing ? `, вместо прежнего <code>${esc(c.id)}.json</code>` : ''}. Обнови страницу сайта, чтобы увидеть её.${
        heroObj && !heroObj.playable
          ? `<div class="warnbox" style="margin-top:.5rem">${esc(name)} пока закрыт на сайте, поэтому история не появится. Чтобы открыть героя, поставь <code>"playable": true</code> для <code>${esc(c.hero)}</code> в <code>app/public/content/${esc(folder)}/universe.json</code>.</div>`
          : ''
      }</li>
      <li>Перед публикацией запусти <code>npm run build</code> в папке <code>app</code>. Сборка проверит файл и скажет, если что-то не так.</li>
    </ol>
    <div class="actions"><button class="btn" data-act="close">Закрыть</button></div>
  </div>`;
  elDlg.querySelector('[data-act-dl="json"]').addEventListener('click', () => {
    download(`${c.id || 'case'}.json`, new Blob([json], { type: 'application/json' }));
    markClean();
  });
  elDlg.querySelector('[data-act-dl="copy"]').addEventListener('click', async (e) => {
    try {
      await navigator.clipboard.writeText(json);
      e.target.textContent = 'Copied ✔';
    } catch {
      e.target.textContent = 'Копирование запрещено — используй «Скачать»';
    }
  });
  elDlg.querySelector('[data-act-dl="images"]')?.addEventListener('click', () => {
    newFiles.forEach(([, v], i) => setTimeout(() => download(v.name, v.file), i * 350));
  });
  if (!elDlg.open) elDlg.showModal();
}
elDlg.addEventListener('click', (e) => {
  if (e.target === elDlg) elDlg.close();
});

// ------------------------------------------------------------------ boot
async function boot() {
  try {
    await loadConfig();
    const open = universeList().filter((u) => u.status === 'open');
    for (const u of open) S.unis[u.id] = await loadUniverse(u.id);
    if (!open.length) throw new Error('No open worlds in config.json');
    for (const u of open) {
      const uni = S.unis[u.id];
      for (const entry of await loadCaseIndex(uni)) {
        let cs;
        try {
          cs = await loadCase(uni, entry.id);
        } catch (err) {
          console.warn(`Case "${entry.id}" was skipped: its file is missing or broken.`, err);
          continue;
        }
        S.catalog.push({
          key: `${u.id}/${entry.id}`,
          uid: u.id,
          heroId: entry.hero,
          order: entry.order,
          caseId: entry.id,
          title: getLoc(cs.title),
          images: allFrames(cs).map((f) => f.image).filter(Boolean),
        });
      }
    }
    S.uid = open[0].id;
    $('#uni').innerHTML = open.map((u) => `<option value="${esc(u.id)}">${esc(getLoc(S.unis[u.id].title))}</option>`).join('');
    fillOpen();
  } catch (e) {
    console.error(e);
    root.innerHTML = '<p class="message" style="padding:2rem">Не удалось загрузить материалы сайта. Открой эту страницу с собранного сайта (а не как файл).</p>';
    return;
  }

  let draft = null;
  try {
    draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
  } catch {
    /* ignore */
  }
  if (draft?.caseData && S.unis[draft.uid]) {
    setCase(draft.uid, draft.heroId, draft.caseData, '');
    S.dirty = true;
    $('#dirty').hidden = false;
    notice(
      `Восстановлен несохранённый черновик от ${esc(new Date(draft.t).toLocaleString())}. Картинки, добавленные до закрытия страницы, нужно добавить заново. <button class="btn btn--small" data-act="discard-draft">Скрыть</button>`,
    );
  } else if (S.catalog.length) {
    await openEntry(S.catalog[0].key);
  } else startNew();

  new ResizeObserver(() => fitBubbles(elCanvas)).observe(document.getElementById('canvas-col'));
  document.fonts?.ready.then(() => fitBubbles(elCanvas));
}
boot();
