import '@fontsource/balsamiq-sans/400.css';
import '@fontsource/balsamiq-sans/700.css';
import '@fontsource/russo-one/400.css';
import '@fontsource/onest/400.css';
import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/700.css';
import '@fontsource/pangolin/400.css';
import './trainer.css';

import { state, loadConfig, setLanguage, ui, t, tx, escapeHtml, universeList, loadUniverse, loadCases, heroCaseIds, asset } from './content.js';
import { getCaseProgress, resetProgress } from './progress.js';
import { mountPlayer } from './player.js';
import { applyDefaultTheme, themeButtonHtml, bindThemeButtons } from './theme.js';
import { fullscreenButtonHtml, bindFullscreenButtons } from './fullscreen.js';
import { initAnalytics } from './analytics.js';

const app = document.getElementById('app');
let cleanup = null;

// ------------------------------------------------------------------ routing
// #/                              home
// #/worlds                        choose a world
// #/w/<world>                     choose a hero
// #/w/<world>/h/<hero>            the hero's episodes (carousel)
// #/w/<world>/h/<hero>/e/<case>   the carousel, opened on that case
// #/w/<world>/h/<hero>/summary    the hero's summary
// #/w/<world>/h/<hero>/c/<case>   play a case
export const go = (path) => {
  location.hash = '#' + path;
};

async function route() {
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  try {
    if (parts.length === 0) return await renderHome();
    if (parts[0] === 'worlds') return renderWorlds();
    if (parts[0] === 'w' && parts.length === 2) return await renderHeroes(parts[1]);
    if (parts[0] === 'w' && parts[2] === 'h' && parts.length === 4) return await renderCases(parts[1], parts[3]);
    if (parts[0] === 'w' && parts[2] === 'h' && parts[4] === 'e' && parts.length === 6) return await renderCases(parts[1], parts[3], parts[5]);
    if (parts[0] === 'w' && parts[2] === 'h' && parts[4] === 'summary' && parts.length === 5) return await renderSummary(parts[1], parts[3]);
    if (parts[0] === 'w' && parts[2] === 'h' && parts[4] === 'c' && parts.length === 6) return await renderPlayer(parts[1], parts[3], parts[5]);
    renderMessage(ui('notFound'), { notFound: true });
  } catch (e) {
    console.error(e);
    renderMessage(ui('loadError'));
  }
}

const heroPath = (uid, hid) => `/w/${encodeURIComponent(uid)}/h/${encodeURIComponent(hid)}`;

// ------------------------------------------------------------------ shared bits
function topbar({ back } = {}) {
  const langs = state.config.languages || [];
  return `
  <header class="topbar">
    ${back ? `<a class="btn-icon" href="#${back}" aria-label="${escapeHtml(ui('back'))}">←</a>` : ''}
    ${fullscreenButtonHtml()}
    <a class="brand" href="#/">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__name">${tx(state.config.site.title)}</span>
    </a>
    <nav class="topbar__nav">
      ${themeButtonHtml()}
      <button class="link-btn" data-modal="about">${escapeHtml(ui('about'))}</button>
      <button class="link-btn link-btn--help" data-modal="help">${escapeHtml(ui('help'))}</button>
      ${
        langs.length > 1
          ? `<select class="lang" aria-label="${escapeHtml(ui('language'))}">${langs.map((l) => `<option value="${l}" ${l === state.lang ? 'selected' : ''}>${l.toUpperCase()}</option>`).join('')}</select>`
          : ''
      }
    </nav>
  </header>`;
}

const phoneHref = (phone) => `tel:${escapeHtml(t(phone).replace(/[^\d+]/g, ''))}`;

function helpBox() {
  const h = state.config.site.help;
  if (!h) return '';
  return `<aside class="helpbox">
    <strong>${tx(h.title)}</strong>
    <p>${tx(h.text)}</p>
    ${
      h.phone
        ? `<div class="helpbox__call">
            <a class="helpbox__phone" href="${phoneHref(h.phone)}">📞 ${tx(h.phone)}</a>
            ${h.hours ? `<span class="helpbox__hours">${tx(h.hours)}</span>` : ''}
            ${h.chatUrl ? `<a class="helpbox__chat" href="${escapeHtml(t(h.chatUrl))}" target="_blank" rel="noopener">${escapeHtml(ui('helpChat'))}</a>` : ''}
          </div>`
        : ''
    }
  </aside>`;
}

function parentNote() {
  const p = state.config.site.parent;
  if (!p?.name) return '';
  const name = tx(p.name);
  return `<p class="footer__parent">${escapeHtml(ui('parentProject'))} ${p.url ? `<a href="${escapeHtml(t(p.url))}" target="_blank" rel="noopener">${name}</a>` : name}</p>`;
}

function page(inner, opts = {}) {
  app.className = opts.stage ? 'page page--stage' : 'page';
  app.innerHTML = opts.stage
    ? `${topbar(opts)}<main class="main main--stage">${inner}</main>`
    : `${topbar(opts)}<main class="main">${inner}</main><footer class="footer">${helpBox()}<button class="link-btn footer__about" data-modal="about">${escapeHtml(ui('about'))}</button>${parentNote()}</footer>`;
  bindChrome();
  window.scrollTo(0, 0);
}

function bindChrome() {
  app.querySelectorAll('[data-modal]').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.modal)));
  bindThemeButtons(app, route);
  bindFullscreenButtons(app);
  const sel = app.querySelector('.lang');
  if (sel) sel.addEventListener('change', async () => {
    await setLanguage(sel.value);
    route();
  });
}

export function openModal(kind) {
  const s = state.config.site;
  const block = kind === 'help' ? s.help : s.about;
  if (!block) return;
  const d = document.createElement('dialog');
  d.className = `modal modal--${kind}`;
  const statsNote = kind === 'about' && state.config.analytics?.metrikaId && s.about.statsNote ? `<p class="modal__note">${tx(s.about.statsNote)}</p>` : '';
  const reset =
    kind === 'about'
      ? `<div class="modal__reset"><button class="btn btn--small" data-act="reset">${escapeHtml(ui('resetProgress'))}</button><span class="modal__resetdone" hidden>${escapeHtml(ui('resetDone'))}</span></div>`
      : '';
  d.innerHTML = `<div class="modal__panel">
    <h2>${tx(block.title)}</h2>
    <p>${tx(block.text)}</p>
    ${
      block.phone
        ? `<p class="modal__call"><a class="helpbox__phone" href="${phoneHref(block.phone)}">📞 ${tx(block.phone)}</a>
            ${block.hours ? `<span class="modal__hours">${tx(block.hours)}</span>` : ''}</p>
           ${block.chatUrl ? `<p><a href="${escapeHtml(t(block.chatUrl))}" target="_blank" rel="noopener">${escapeHtml(ui('helpChat'))}</a></p>` : ''}`
        : ''
    }
    ${statsNote}
    ${kind === 'about' ? `<div class="modal__theme">${themeButtonHtml()}</div>` : ''}
    ${reset}
    <button class="modal__close" value="close">${escapeHtml(ui('close'))}</button>
  </div>`;
  document.body.appendChild(d);
  d.querySelector('.modal__close').addEventListener('click', () => d.close());
  bindThemeButtons(d, () => {
    d.close();
    route();
  });
  d.querySelector('[data-act="reset"]')?.addEventListener('click', (e) => {
    resetProgress();
    e.currentTarget.disabled = true;
    d.querySelector('.modal__resetdone').hidden = false;
  });
  d.addEventListener('close', () => {
    d.remove();
    // Progress badges on the page may have changed.
    if (kind === 'about' && d.querySelector('.modal__resetdone:not([hidden])') && !app.classList.contains('player-root')) route();
  });
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close();
  });
  d.showModal();
}

function renderMessage(text, { notFound = false } = {}) {
  const img = notFound && state.config.site.notFoundImage ? `<img class="message__img" src="${asset('', t(state.config.site.notFoundImage))}" alt=""/>` : '';
  page(
    `<section class="section section--message">${img}<p class="message">${escapeHtml(text)}</p><a class="btn btn--primary" href="#/">${escapeHtml(ui('home'))}</a></section>`,
  );
}

/** A step icon may be an emoji/text or a picture path (e.g. "images/step-watch.png"). */
const iconHtml = (icon) => {
  const v = t(icon);
  return /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(v) ? `<img src="${asset('', v)}" alt=""/>` : escapeHtml(v);
};

/**
 * Where "Start" leads: straight to the hero's episodes while only one world
 * and one hero can be played; otherwise to the list of worlds.
 */
async function startPath() {
  const open = universeList().filter((u) => u.status === 'open');
  if (open.length !== 1) return '/worlds';
  const uni = await loadUniverse(open[0].id);
  const playable = (uni?.heroes || []).filter((h) => h.playable);
  return playable.length === 1 ? heroPath(uni.id, playable[0].character) : `/w/${encodeURIComponent(uni.id)}`;
}

// ------------------------------------------------------------------ home: a rack of comic issues
// One issue per hero that has "issue" in universe.json (cover, quote). Playable
// heroes open their episodes; the rest are stamped "soon". ‹ › / swipe / keys
// bring a cover to the front. The first visit opens with the noise intro.
const storyWord = (n) => {
  const d = n % 10, h = n % 100;
  return ui(d === 1 && h !== 11 ? 'story1' : d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'story2' : 'story5');
};

async function renderHome() {
  const entry = universeList().find((u) => u.status === 'open');
  const uni = entry && (await loadUniverse(entry.id));
  if (!uni) return renderMessage(ui('loadError'));
  const heroes = uni.heroes.filter((h) => h.issue);
  const counts = await Promise.all(
    heroes.map(async (h) => {
      if (!h.playable) return null;
      const ids = (await loadCases(uni, await heroCaseIds(uni, h.character))).map((x) => x.id);
      return { total: ids.length, done: ids.filter((id) => getCaseProgress(uni.id, h.character, id).done).length };
    }),
  );
  const mast = escapeHtml(t(state.config.site.title));
  const issues = heroes.map((h, i) => {
    const c = uni.characters[h.character] || {};
    const n = i + 1;
    const open = h.playable && counts[i]?.total > 0;
    const k = counts[i];
    const sub = !open ? ui('issueDrawing') : k.done ? ui('progress', { done: k.done, total: k.total }) : ui('issueStories', { world: t(uni.title), count: `${k.total} ${storyWord(k.total)}` });
    return {
      n, open, hook: t(h.tagline), href: '#' + heroPath(uni.id, h.character),
      html: `<button type="button" class="cv ${open ? '' : 'cv--soon'}" data-i="${i}" aria-label="${escapeHtml(ui('issueNo', { n }))}: ${escapeHtml(t(c.name))}">
        <span class="cv__mast">${mast}</span>
        <span class="cv__meta"><span>${escapeHtml(ui('issueNo', { n }))}</span><span>${escapeHtml(ui('issueFree'))}</span></span>
        <span class="cv__art"><img src="${asset(uni.folder, h.issue.cover)}" alt="" ${i > 2 ? 'loading="lazy"' : ''}/>
          ${h.issue.quote ? `<span class="cv__bb">${tx(h.issue.quote)}</span>` : ''}
          ${open ? `<span class="cv__star">${escapeHtml(ui('issueNew')).replace(' ', '<br>')}</span>` : `<span class="cv__stamp">${escapeHtml(ui('soon'))}</span>`}</span>
        <span class="cv__name">${tx(c.name)}</span>
        <span class="cv__sub"><span>${escapeHtml(sub)}</span></span>
      </button>`,
    };
  });
  page(
    `<section class="issues">
      <div class="rack">
        ${issues.map((x) => x.html).join('')}
        <button class="rack__arr rack__arr--prev" type="button" aria-label="${escapeHtml(ui('prevIssue'))}">‹</button>
        <button class="rack__arr rack__arr--next" type="button" aria-label="${escapeHtml(ui('nextIssue'))}">›</button>
      </div>
      <div class="issues__under">
        <p class="issues__hook"></p>
        <a class="issues__go" href="#"></a>
        <button class="issues__about" type="button" data-modal="about">${escapeHtml(ui('about'))}</button>
      </div>
    </section>`,
    { stage: true },
  );
  const covers = [...app.querySelectorAll('.cv')];
  const goBtn = app.querySelector('.issues__go');
  const hook = app.querySelector('.issues__hook');
  let cur = Math.max(0, issues.findIndex((x) => x.open));
  const lay = () => {
    covers.forEach((el, i) => {
      const d = i - cur, a = Math.abs(d), s = Math.sign(d);
      const [x, sc, r] = [['0px', 1, 0], ['calc(var(--h) * .58)', 0.8, 4], ['calc(var(--h) * 1.02)', 0.64, 8]][Math.min(a, 2)];
      el.style.setProperty('--x', a ? `calc(${s} * ${x})` : '0px');
      el.style.setProperty('--s', sc);
      el.style.setProperty('--rot', `${s * r}deg`);
      el.style.zIndex = 10 - a;
      el.style.opacity = a > 2 ? 0 : 1;
      el.style.pointerEvents = a > 2 ? 'none' : '';
      el.tabIndex = a ? -1 : 0;
    });
    const it = issues[cur];
    hook.textContent = it.hook;
    goBtn.textContent = ui(it.open ? 'issueRead' : 'issueSoon', { n: it.n });
    goBtn.classList.toggle('is-soon', !it.open);
    goBtn.setAttribute('href', it.open ? it.href : '#/');
    goBtn.toggleAttribute('aria-disabled', !it.open);
  };
  const turn = (d) => {
    cur = (cur + d + issues.length) % issues.length;
    lay();
  };
  covers.forEach((el, i) =>
    el.addEventListener('click', () => {
      if (i !== cur) return (cur = i), lay();
      if (issues[i].open) location.hash = issues[i].href;
    }),
  );
  app.querySelector('.rack__arr--prev').addEventListener('click', () => turn(-1));
  app.querySelector('.rack__arr--next').addEventListener('click', () => turn(1));
  const onKey = (e) => {
    if (document.querySelector('dialog[open], .noise:not(.is-gone)')) return;
    if (e.key === 'ArrowLeft') turn(-1);
    if (e.key === 'ArrowRight') turn(1);
  };
  document.addEventListener('keydown', onKey);
  let x0 = null;
  const rack = app.querySelector('.rack');
  rack.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  rack.addEventListener('pointerup', (e) => {
    if (x0 != null && Math.abs(e.clientX - x0) > 50) turn(e.clientX < x0 ? 1 : -1);
    x0 = null;
  });
  lay();
  const stopNoise = playNoise();
  cleanup = () => {
    document.removeEventListener('keydown', onKey);
    stopNoise();
  };
}

// ------------------------------------------------------------------ home: noise intro (first visit)
// Insults pile up on black, faster and faster, then fall away and leave
// "Ты не один". On an upright phone it waits for the turn, then 2 s.
const NOISE_KEY = 'tno-noise-seen';
function playNoise() {
  const s = state.config.site;
  const words = (s.noise || []).map(t);
  let seen = false;
  try { seen = sessionStorage.getItem(NOISE_KEY) === '1'; } catch {} // once per browser session
  if (new URLSearchParams(location.search).has('intro')) seen = false; // ?intro replays it
  if (!words.length || seen) return () => {};
  const el = document.createElement('div');
  el.className = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'noise noise--calm' : 'noise';
  el.innerHTML = `<div class="noise__calm"><div><b>${tx(s.calm?.title || s.title)}</b><span>${tx(s.calm?.text || '')}</span></div></div>
    <button class="noise__skip" type="button">${escapeHtml(ui('skip'))}</button>`;
  document.body.appendChild(el);
  document.body.classList.add('noise-on');
  const timers = [];
  const T = (f, ms) => timers.push(setTimeout(f, ms));
  const portrait = matchMedia('(orientation: portrait) and (max-width: 600px)');
  let started = false, done = false;
  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    portrait.removeEventListener('change', check);
    document.removeEventListener('keydown', onEsc);
    try { sessionStorage.setItem(NOISE_KEY, '1'); } catch {}
    el.classList.add('is-gone');
    document.body.classList.remove('noise-on');
    setTimeout(() => el.remove(), 900);
  };
  const onEsc = (e) => e.key === 'Escape' && finish();
  document.addEventListener('keydown', onEsc);
  el.querySelector('.noise__skip').addEventListener('click', finish);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const start = () => {
    // every line once, then a second, smaller wave of the same lines to fill the gaps (~100 bubbles)
    const extra = words.map((w) => [rnd(), w]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const all = [...words.map((w) => [w, false]), ...extra.map((w) => [w, true])];
    const bubbles = all.map(([w, small], i) => {
      const b = document.createElement('div');
      b.className = 'noise__b';
      b.textContent = w;
      const big = !small && rnd() < 0.3;
      const fs = (big ? 30 + rnd() * 22 : small ? 12 + rnd() * 10 : 16 + rnd() * 14) / 7.2;
      b.style.cssText = `left:${8 + rnd() * 84}%;top:${10 + rnd() * 80}%;--r:${(rnd() - 0.5) * 16}deg;--fs:${fs}vh;--tl:${15 + rnd() * 55}%`;
      el.insertBefore(b, el.firstChild);
      return b;
    });
    bubbles.forEach((b, i) =>
      T(() => {
        b.classList.add('is-on');
        bubbles.slice(0, Math.max(0, i - 10)).forEach((o) => o.classList.add('is-dim'));
      }, 300 + Math.round(4600 * Math.pow(i / bubbles.length, 0.7))),
    );
    bubbles.forEach((b, i) => T(() => b.classList.add('is-off'), 5300 + i * 12));
    T(() => el.querySelector('.noise__calm').classList.add('is-on'), 6900);
    T(finish, 9200);
  };
  const askedToTurn = portrait.matches;
  function check() {
    if (portrait.matches || started) return;
    started = true;
    setTimeout(() => !done && start(), askedToTurn ? 2000 : 0);
  }
  portrait.addEventListener('change', check);
  check();
  return finish;
}

// ------------------------------------------------------------------ worlds
function renderWorlds() {
  const cards = universeList()
    .map((u) => {
      const open = u.status === 'open';
      return `<li>
        <a class="card panel ${open ? '' : 'is-locked'}" ${open ? `href="#/w/${encodeURIComponent(u.id)}"` : 'aria-disabled="true"'} data-world="${escapeHtml(u.id)}">
          <div class="card__img"><img src="${asset('', u.cover || (u.folder ? u.folder + '/cover.svg' : ''))}" alt="" loading="lazy"/>${open ? '' : `<span class="lock">🔒 ${escapeHtml(ui('soon'))}</span>`}</div>
          <div class="card__body">
            <h3 class="card__title" data-title></h3>
            <p data-desc></p>
          </div>
        </a>
      </li>`;
    })
    .join('');
  page(
    `<section class="section">
      <h1 class="section__title">${escapeHtml(ui('chooseWorld'))}</h1>
      <p class="section__hint">${escapeHtml(ui('chooseWorldHint'))}</p>
      <ul class="grid grid--worlds">${cards}</ul>
    </section>`,
    { back: '/' },
  );
  // Fill in titles: open worlds keep theirs in their own universe file.
  for (const u of universeList()) {
    const el = app.querySelector(`[data-world="${CSS.escape(u.id)}"]`);
    const fill = (title, desc) => {
      el.querySelector('[data-title]').textContent = t(title);
      el.querySelector('[data-desc]').textContent = t(desc);
    };
    if (u.status === 'open') {
      loadUniverse(u.id).then((data) => data && fill(u.title || data.title, u.description || data.description));
    } else fill(u.title, u.description);
  }
  app.querySelectorAll('.is-locked').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
}

// ------------------------------------------------------------------ heroes
async function renderHeroes(uid) {
  const uni = await loadUniverse(uid);
  if (!uni) return renderMessage(ui('notFound'));
  // Only count cases whose files actually load.
  const available = await Promise.all(uni.heroes.map(async (h) => (h.playable ? loadCases(uni, await heroCaseIds(uni, h.character)) : [])));
  const cards = uni.heroes
    .map((h, hi) => {
      const c = uni.characters[h.character] || {};
      const href = `#/w/${encodeURIComponent(uid)}/h/${encodeURIComponent(h.character)}`;
      const ids = available[hi].map((x) => x.id);
      const total = ids.length;
      const done = ids.filter((id) => getCaseProgress(uid, h.character, id).done).length;
      return `<li>
        <a class="hero panel ${h.playable ? '' : 'is-locked'}" ${h.playable ? `href="${href}"` : 'aria-disabled="true"'} style="--c:${escapeHtml(c.color || '#888')}">
          <div class="hero__portrait">${c.portrait ? `<img src="${asset(uni.folder, c.portrait)}" alt="" loading="lazy"/>` : ''}
            ${h.playable ? '' : `<span class="lock">🔒 ${escapeHtml(ui('soon'))}</span>`}</div>
          <div class="hero__body">
            <h3 class="hero__name">${tx(c.name)}</h3>
            <p class="hero__role">${tx(c.role)}</p>
            <p class="hero__tag">${tx(h.tagline)}</p>
            ${h.playable ? `<span class="btn btn--primary btn--small btn--arrow">${escapeHtml(ui('play'))}</span>${total ? `<span class="hero__progress">${escapeHtml(ui('progress', { done, total }))}</span>` : ''}` : `<span class="hero__soon">${escapeHtml(ui('locked'))}</span>`}
          </div>
        </a>
      </li>`;
    })
    .join('');
  page(
    `<section class="section">
      <p class="eyebrow">${tx(uni.title)}</p>
      <h1 class="section__title">${escapeHtml(ui('chooseHero'))}</h1>
      <p class="section__hint">${escapeHtml(ui('chooseHeroHint'))}</p>
      <ul class="grid grid--heroes">${cards}</ul>
    </section>`,
    { back: '/worlds' },
  );
  app.querySelectorAll('.is-locked').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
}

// ------------------------------------------------------------------ hero data
async function heroData(uid, hid) {
  const uni = await loadUniverse(uid);
  const hero = uni?.heroes.find((h) => h.character === hid);
  if (!hero || !hero.playable) return null;
  // Only cases whose files actually load.
  const cases = (await loadCases(uni, await heroCaseIds(uni, hid))).map((x) => ({ ...x.data, id: x.id }));
  return { uni, hero, c: uni.characters[hid] || {}, cases };
}

/** Locked heroes and worlds, as one small "coming soon" line. */
function soonStrip(uni, hid) {
  const heroes = uni.heroes.filter((h) => !h.playable && h.character !== hid).map((h) => t(uni.characters[h.character]?.name));
  const worlds = universeList()
    .filter((u) => u.status !== 'open')
    .map((u) => t(u.title));
  if (!heroes.length && !worlds.length) return '';
  const chip = (s) => `<span class="soon__chip">${escapeHtml(s)}</span>`;
  return `<aside class="soon">
    <strong class="soon__label">🔒 ${escapeHtml(ui('soon'))}:</strong>
    ${heroes.length ? `<span class="soon__group">${escapeHtml(ui('soonHeroes'))} ${heroes.map(chip).join('')}</span>` : ''}
    ${worlds.length ? `<span class="soon__group">${escapeHtml(ui('soonWorlds'))} ${worlds.map(chip).join('')}</span>` : ''}
  </aside>`;
}

// ------------------------------------------------------------------ episodes (carousel)
// One case at a time, like an episode menu: big cover, number, title, short
// summary, Play. ‹ › / swipe / arrow keys flip; dots jump. The last card
// leads to the hero's summary.
async function renderCases(uid, hid, focus) {
  const d = await heroData(uid, hid);
  if (!d) return renderMessage(ui('notFound'), { notFound: true });
  const { uni, hero, c, cases } = d;
  const base = heroPath(uid, hid);
  if (!cases.length) return renderMessage(ui('noCases'));

  const slides = [...cases.map((cs, i) => ({ kind: 'case', cs, n: i + 1 })), { kind: 'summary' }];
  let n;
  if (focus === 'summary') n = slides.length - 1;
  else if (focus) n = Math.max(0, cases.findIndex((x) => x.id === focus));
  else {
    n = cases.findIndex((x) => !getCaseProgress(uid, hid, x.id).done);
    if (n < 0) n = slides.length - 1;
  }

  const back = (await startPath()) === base ? '/' : `/w/${encodeURIComponent(uid)}`;
  const color = escapeHtml(c.color || '#888');
  const coverOf = (sl) => (sl.kind === 'case' ? asset(uni.folder, sl.cs.cover || sl.cs.frames?.[0]?.image) : c.portrait ? asset(uni.folder, c.portrait) : '');
  // Small picture for the strip: phones shrink a full-size ink drawing into black specks.
  const thumbOf = (sl) => (sl.cs.thumb ? asset(uni.folder, sl.cs.thumb) : coverOf(sl));
  // The episode art fills the screen; a caption panel, edge arrows and a
  // strip of small episode panels sit on top of it.
  page(
    `<section class="stage2" style="--c:${color}" aria-label="${escapeHtml(ui('cases'))}">
      <div class="stage2__slide" aria-live="polite"></div>
      <button class="stage2__turn stage2__turn--prev" data-go="-1" aria-label="${escapeHtml(ui('prev'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="stage2__turn stage2__turn--next" data-go="1" aria-label="${escapeHtml(ui('next'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <nav class="stage2__strip" aria-label="${escapeHtml(ui('cases'))}">
        <ol>${slides
        .map((sl, i) => {
          const p = sl.kind === 'case' ? getCaseProgress(uid, hid, sl.cs.id) : null;
          const title = sl.kind === 'case' ? t(sl.cs.title) : ui('summary');
          const mark = p?.best ? ' ★' : p?.done ? ' ✓' : '';
          const label = sl.kind === 'case' ? `${ui('caseNumber', { n: sl.n })}: ${title}` : title;
          return `<li><button class="mini2 ${sl.kind === 'summary' ? 'mini2--end' : ''}" data-n="${i}" aria-label="${escapeHtml(label)}">
            ${sl.kind === 'case' ? `<img src="${thumbOf(sl)}" alt="" loading="lazy"/>` : ''}
            <span>${sl.kind === 'case' ? `<b>${sl.n}</b>` : ''}<i>${escapeHtml(title)}</i>${mark}</span></button></li>`;
        })
        .join('')}</ol></nav>
    </section>`,
    { back, stage: true },
  );

  const stage = app.querySelector('.stage2__slide');
  const who = `${c.portrait ? `<img src="${asset(uni.folder, c.portrait)}" alt=""/>` : ''}${tx(c.name)}`;
  const slideHtml = (sl) => {
    if (sl.kind === 'summary') {
      const best = cases.filter((x) => getCaseProgress(uid, hid, x.id).best).length;
      return `<article class="slide2 slide2--summary">
        ${c.portrait ? `<img class="slide2__art" src="${asset(uni.folder, c.portrait)}" alt=""/>` : ''}
        <div class="cap2">
          <h1 class="cap2__title">${escapeHtml(ui('summaryTitle', { name: t(c.name) }))}</h1>
          <p class="cap2__sum">${escapeHtml(ui('summaryFound', { done: best, total: cases.length }))}</p>
          <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${base}/summary">${escapeHtml(ui('openSummary'))}</a></div>
        </div>
      </article>`;
    }
    const cs = sl.cs;
    const p = getCaseProgress(uid, hid, cs.id);
    const status = p.best ? `<span class="badge badge--best">★ ${escapeHtml(ui('completedBest'))}</span>` : p.done ? `<span class="badge">${escapeHtml(ui('completed'))}</span>` : '';
    return `<article class="slide2">
      <img class="slide2__art" src="${coverOf(sl)}" alt=""/>
      <div class="cap2">
        <h1 class="cap2__title">${tx(cs.title)}</h1>
        <p class="cap2__sum">${tx(cs.summary)}</p>
        <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${base}/c/${encodeURIComponent(cs.id)}">${escapeHtml(p.done ? ui('replay') : ui('play'))}</a>${status}</div>
      </div>
    </article>`;
  };

  const show = (k, dir = 0) => {
    n = Math.min(Math.max(k, 0), slides.length - 1);
    const sl = slides[n];
    stage.innerHTML = slideHtml(sl);
    stage.style.setProperty('--dir', dir);
    stage.firstElementChild.classList.toggle('is-moving', dir !== 0);
    app.querySelectorAll('.mini2').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.n) === n)));
    app.querySelector('.stage2__turn--prev').disabled = n === 0;
    app.querySelector('.stage2__turn--next').disabled = n === slides.length - 1;
    // Keep the address in step without re-rendering, so "back" from a case returns here.
    const id = sl.kind === 'summary' ? 'summary' : sl.cs.id;
    history.replaceState(null, '', `#${base}/e/${encodeURIComponent(id)}`);
  };

  app.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => show(n + Number(b.dataset.go), Number(b.dataset.go))));
  app.querySelectorAll('.mini2').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.n), Math.sign(Number(b.dataset.n) - n))));

  // swipe
  let sx = null;
  let sy = null;
  stage.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
    sy = e.clientY;
  });
  stage.addEventListener('pointerup', (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(n + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  // arrow keys
  const onKey = (e) => {
    if (document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') show(n + 1, 1);
    else if (e.key === 'ArrowLeft') show(n - 1, -1);
  };
  document.addEventListener('keydown', onKey);
  cleanup = () => document.removeEventListener('keydown', onKey);

  show(n);
}

// ------------------------------------------------------------------ summary
async function renderSummary(uid, hid) {
  const d = await heroData(uid, hid);
  if (!d) return renderMessage(ui('notFound'), { notFound: true });
  const { uni, c, cases } = d;
  const base = heroPath(uid, hid);
  let found = 0;
  const rows = cases
    .map((cs, i) => {
      const p = getCaseProgress(uid, hid, cs.id);
      if (p.best) found++;
      const first = p.first || p.tried[0];
      const opt = cs.choice?.options?.find((o) => o.id === first);
      const href = `#${base}/c/${encodeURIComponent(cs.id)}`;
      const status = p.best
        ? `<span class="badge badge--best">★ ${escapeHtml(ui('completedBest'))}</span>`
        : p.done
          ? `<a class="btn btn--small" href="${href}">↺ ${escapeHtml(ui('tryAgain'))}</a>`
          : `<a class="btn btn--small btn--primary btn--arrow" href="${href}">${escapeHtml(ui('play'))}</a>`;
      return `<li class="summary__row panel">
        <span class="summary__num">${i + 1}</span>
        <div class="summary__text">
          <strong>${tx(cs.title)}</strong>
          <span>${opt ? `${escapeHtml(ui('firstChoice'))}: ${tx(opt.label)}` : escapeHtml(ui('notStarted'))}</span>
        </div>
        ${status}
      </li>`;
    })
    .join('');
  const strategies = cases
    .filter((cs) => getCaseProgress(uid, hid, cs.id).best && cs.takeaway)
    .map((cs) => `<li class="strategy panel"><strong>${tx(cs.title)}</strong><p>${tx(cs.takeaway)}</p></li>`)
    .join('');
  page(
    `<section class="section summary">
      <p class="eyebrow">${escapeHtml(ui('summary'))} · ${tx(uni.title)}</p>
      <h1 class="section__title">${escapeHtml(ui('summaryTitle', { name: t(c.name) }))}</h1>
      <p class="section__hint">${escapeHtml(ui('summaryFound', { done: found, total: cases.length }))}</p>
      <ol class="summary__list">${rows}</ol>
      <h2 class="section__sub">${escapeHtml(ui('strategies'))}</h2>
      ${strategies ? `<ul class="grid strategies">${strategies}</ul>` : `<p class="section__hint">${escapeHtml(ui('strategiesEmpty'))}</p>`}
      <p class="summary__honest">${escapeHtml(ui('notMagic'))}</p>
    </section>`,
    { back: `${base}/e/summary` },
  );
}

// ------------------------------------------------------------------ player
async function renderPlayer(uid, hid, cid) {
  const uni = await loadUniverse(uid);
  const hero = uni?.heroes.find((h) => h.character === hid);
  if (!hero || !hero.playable) return renderMessage(ui('notFound'), { notFound: true });
  // Numbering and "next case" follow only the cases that actually load.
  const list = await loadCases(uni, await heroCaseIds(uni, hid));
  const index = list.findIndex((x) => x.id === cid);
  if (index < 0) return renderMessage(ui('notFound'), { notFound: true });
  const cs = { ...list[index].data, id: cid };
  const nextId = list[index + 1]?.id;
  const base = heroPath(uid, hid);
  app.className = 'player-root';
  cleanup = mountPlayer(app, {
    universe: uni,
    heroId: hid,
    caseData: cs,
    caseNumber: index + 1,
    // "Back" returns to the carousel, on this case.
    casesPath: `${base}/e/${encodeURIComponent(cid)}`,
    nextPath: nextId ? `${base}/c/${encodeURIComponent(nextId)}` : `${base}/summary`,
    isLast: !nextId,
    openModal,
  });
}

// ------------------------------------------------------------------ phones: landscape only
// A web page can't lock the orientation, so upright phones get this screen.
function mountRotateScreen() {
  const el = document.createElement('div');
  el.className = 'rotate2';
  el.setAttribute('role', 'dialog');
  el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="14" width="44" height="78" rx="7" stroke-width="5" transform="rotate(-8 60 53)"/>
      <rect class="rotate2__new" x="22" y="70" width="78" height="40" rx="7" stroke-width="5"/>
      <path d="M96 22 q16 18 6 40" stroke-width="5"/><path d="M93 56 l9 7 6-10" stroke-width="5"/>
    </svg>
    <h2>${escapeHtml(ui('rotateTitle'))}</h2>
    <p>${escapeHtml(ui('rotateText'))}</p>`;
  document.body.appendChild(el);
}

// ------------------------------------------------------------------ start
(async () => {
  try {
    await loadConfig();
  } catch (e) {
    console.error(e);
    app.innerHTML = '<p class="message">Не удалось загрузить материалы. Обновите страницу.</p>';
    return;
  }
  applyDefaultTheme();
  mountRotateScreen();
  initAnalytics(state.config);
  document.title = `${t(state.config.site.title)} — ${t(state.config.site.subtitle)}`;
  window.addEventListener('hashchange', route);
  route();
})();
