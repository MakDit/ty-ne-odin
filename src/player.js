// The comic "film" player: (first visit: a one-time note) → story frames →
// key moment (choice) → 1–2 result frames → explanation.
// The case's title card now lives in the episode carousel (main.js), so
// "Play" there starts straight on the first frame.
// Any frame may carry "timeJump": "Через неделю…" — a short black card is
// shown before that frame (tap to skip; it also moves on by itself).
import { ui, t, tx, escapeHtml, asset } from './content.js';
import { getCaseProgress, recordChoice, introSeen, markIntroSeen } from './progress.js';
import { frameHtml as drawFrame, fitBubbles as fitIn, cameraTransform } from './comic.js';
import { themeButtonHtml, bindThemeButtons } from './theme.js';
import { fullscreenButtonHtml, bindFullscreenButtons } from './fullscreen.js';
import { trackFirstChoice } from './analytics.js';

const LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е'];
const chev = (d) => `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHEV_L = chev('M15 5l-7 7 7 7');
const CHEV_R = chev('M9 5l7 7-7 7');
const ROTATE_KEY = 'trainer-rotate-ok';

/** "explanation" is one paragraph, or a list of short points: ["…", "…"]. */
function explanationHtml(v) {
  if (Array.isArray(v)) return `<ul class="result__points">${v.map((x) => `<li>${tx(x)}</li>`).join('')}</ul>`;
  return `<p class="result__text">${tx(v)}</p>`;
}

export function mountPlayer(root, opts) {
  const { universe, heroId, caseData: cs, caseNumber, casesPath, nextPath, isLast, openModal } = opts;
  const folder = universe.folder;
  const chars = universe.characters || {};
  const story = cs.frames || [];
  const choice = cs.choice;

  const s = { phase: 'note', i: 0, option: null, j: 0, jump: false, revealUntil: 0, b: 0 };
  let jumpTimer = null;
  if (introSeen()) start();
  let swiped = false;

  root.innerHTML = `
  <div class="player ${sessionStorage.getItem(ROTATE_KEY) ? 'rotate-ok' : ''}">
    <header class="player__bar">
      <a class="btn-icon" href="#${casesPath}" aria-label="${escapeHtml(ui('toCases'))}">←</a>
      <div class="player__title"><span class="eyebrow">${escapeHtml(ui('caseNumber', { n: caseNumber }))}</span><strong>${tx(cs.title)}</strong></div>
      <ol class="dots" aria-hidden="true"></ol>
      <span class="player__theme"></span>
      <button class="btn-icon btn-icon--help" data-modal="help" aria-label="${escapeHtml(ui('help'))}">?</button>
      ${fullscreenButtonHtml()}
    </header>
    <div class="player__stage"></div>
    <div class="rotate-hint" role="dialog" aria-modal="true">
      <div class="rotate-hint__phone" aria-hidden="true"></div>
      <h2>${escapeHtml(ui('rotateTitle'))}</h2>
      <p>${escapeHtml(ui('rotateText'))}</p>
      <button class="btn">${escapeHtml(ui('rotateAnyway'))}</button>
    </div>
  </div>`;

  const player = root.querySelector('.player');
  const stage = root.querySelector('.player__stage');
  const dotsEl = root.querySelector('.dots');
  root.querySelector('[data-modal]').addEventListener('click', () => openModal('help'));
  bindFullscreenButtons(root);
  const themeSlot = root.querySelector('.player__theme');
  const mountTheme = () => {
    themeSlot.innerHTML = themeButtonHtml('theme-btn--player');
    bindThemeButtons(themeSlot, mountTheme);
  };
  mountTheme();
  root.querySelector('.rotate-hint .btn').addEventListener('click', () => {
    sessionStorage.setItem(ROTATE_KEY, '1');
    player.classList.add('rotate-ok');
  });

  // ---------------------------------------------------------------- frames
  const frameHtml = (f, tag) => drawFrame(f, { chars, src: asset(folder, f.image), tag, camera: !!f.shots?.length && tag !== ui('keyMoment') });

  // ---------------------------------------------------------------- camera
  /**
   * Zoom shots, set in the editor: a frame with "shots" plays
   *   whole picture → shot 1 → shot 2 … → whole picture, one tap each.
   * A shot may bring in a line ("line": bubble index); lines not brought in
   * by any shot appear on the final whole picture. No shots = no camera.
   */
  function camPlan(f) {
    if (!f?.shots?.length) return [];
    return [{ wide: true, start: true }, ...f.shots, { wide: true }];
  }
  const camSteps = (f) => camPlan(f).length;

  function applyCam(opening = false) {
    const f = currentFrame();
    const fr = stage.querySelector('.frame--cam');
    const plan = camPlan(f);
    if (!fr || !plan.length) return;
    s.b = Math.min(s.b, plan.length - 1);
    fr.classList.add('revealed');
    const shot = plan[s.b];
    const cam = fr.querySelector('.cam');
    if (opening) {
      cam.style.transition = 'none';
      requestAnimationFrame(() => requestAnimationFrame(() => (cam.style.transition = '')));
    }
    cam.style.transform = cameraTransform(shot.wide ? null : shot);
    // lines appear when a shot brings them in; all show on the final whole picture
    let shown = -1;
    plan.slice(0, s.b + 1).forEach((p) => p.line != null && (shown = Math.max(shown, p.line)));
    const end = shot.wide && !shot.start;
    fr.querySelectorAll('.cam > .bubble').forEach((el, k) => {
      el.classList.toggle('is-hidden', !end && k > shown);
      el.classList.toggle('is-dim', !end && shot.line != null && k < shot.line);
    });
  }
  const fitBubbles = () => fitIn(stage);

  const ro = new ResizeObserver(() => fitBubbles());
  ro.observe(stage);

  function startReveal() {
    const fr = stage.querySelector('.frame');
    if (!fr) return;
    const n = fr.querySelectorAll('.bubble, .caption').length;
    s.revealUntil = fr.classList.contains('frame--cam') ? 0 : performance.now() + 450 + n * 650;
    requestAnimationFrame(() => fitBubbles());
    const img = fr.querySelector('img');
    if (img && !img.complete) img.addEventListener('load', () => fitBubbles(), { once: true });
  }

  function revealAll() {
    const fr = stage.querySelector('.frame');
    if (fr) fr.classList.add('revealed');
    s.revealUntil = 0;
  }

  function preload(list) {
    for (const f of list) if (f?.image) new Image().src = asset(folder, f.image);
  }

  // ---------------------------------------------------------------- dots
  function renderDots() {
    const items = [];
    story.forEach((_, k) => items.push({ kind: 'frame', on: s.phase === 'story' && s.i === k, past: s.phase !== 'note' && (s.phase !== 'story' || k < s.i) }));
    items.push({ kind: 'key', on: s.phase === 'choice', past: s.phase === 'outcome' || s.phase === 'result' });
    if (s.option) {
      s.option.frames.forEach((_, k) => items.push({ kind: 'frame', on: s.phase === 'outcome' && s.j === k, past: s.phase === 'result' || (s.phase === 'outcome' && k < s.j) }));
      items.push({ kind: 'end', on: s.phase === 'result', past: false });
    } else items.push({ kind: 'end', on: false, past: false });
    dotsEl.innerHTML = items.map((d) => `<li class="dot dot--${d.kind} ${d.on ? 'is-on' : ''} ${d.past ? 'is-past' : ''}"></li>`).join('');
  }

  // ---------------------------------------------------------------- phases
  function filmRow(inner, { prev = true, next = true } = {}) {
    return `<div class="filmrow">
      <button class="navbtn navbtn--prev" ${prev ? '' : 'disabled'} aria-label="${escapeHtml(ui('prev'))}">${CHEV_L}</button>
      <div class="filmrow__frame">${inner}</div>
      <button class="navbtn navbtn--next" ${next ? '' : 'disabled'} aria-label="${escapeHtml(ui('next'))}">${CHEV_R}</button>
    </div>`;
  }

  function render(dir = 1) {
    renderDots();
    stage.dataset.phase = s.phase;
    stage.style.setProperty('--dir', dir);
    clearTimeout(jumpTimer);
    if (s.phase === 'note') {
      // One-time note before the very first case on this device.
      stage.innerHTML = filmRow(
        `<div class="blackcard blackcard--note"><p>${escapeHtml(ui('firstNote'))}</p><span class="blackcard__hint">${escapeHtml(ui('tapToStart'))}</span></div>`,
        { prev: false },
      );
      preload(story.slice(0, 2));
    } else if (s.jump && (s.phase === 'story' || s.phase === 'outcome')) {
      // "Через неделю…" card before a frame; moves on by itself.
      const f = currentFrame();
      stage.innerHTML = filmRow(`<div class="blackcard blackcard--jump"><p>${tx(f.timeJump)}</p></div>`, { prev: canGoBack() });
      preload([f]);
      jumpTimer = setTimeout(() => {
        if (s.jump && currentFrame() === f) next();
      }, 1700);
    } else if (s.phase === 'story') {
      stage.innerHTML = filmRow(frameHtml(story[s.i]), { prev: canGoBack() });
      preload([story[s.i + 1] || choice.frame]);
      startReveal();
      applyCam(true);
    } else if (s.phase === 'choice') {
      const p = getCaseProgress(universe.id, heroId, cs.id);
      const prompt = choice.prompt ? t(choice.prompt) : ui('defaultPrompt');
      const options = choice.options
        .map((o, k) => {
          const tried = p.tried.includes(o.id);
          return `<li><button class="option ${tried ? (o.best ? 'is-tried-best' : 'is-tried') : ''}" data-opt="${escapeHtml(o.id)}" style="--k:${k}">
            <span class="option__letter">${LETTERS[k]}</span>
            <span class="option__label">${tx(o.label)}</span>
            ${tried ? `<span class="option__mark" title="${escapeHtml(ui('tried'))}">${o.best ? '★' : '✓'}</span>` : ''}
          </button></li>`;
        })
        .join('');
      stage.innerHTML = `<div class="choice">
        <button class="navbtn navbtn--prev" ${story.length ? '' : 'disabled'} aria-label="${escapeHtml(ui('prev'))}">${CHEV_L}</button>
        <div class="choice__frame">${frameHtml(choice.frame, ui('keyMoment'))}</div>
        <div class="choice__panel panel">
          <h2 class="choice__prompt">${escapeHtml(prompt)}</h2>
          <ol class="options" data-count="${choice.options.length}">${options}</ol>
        </div>
      </div>`;
      stage.querySelectorAll('.option').forEach((b) => b.addEventListener('click', () => pick(b.dataset.opt)));
      preload(choice.options.map((o) => o.frames?.[0]));
      startReveal();
    } else if (s.phase === 'outcome') {
      stage.innerHTML = filmRow(frameHtml(s.option.frames[s.j], ui('whatNext')));
      preload([s.option.frames[s.j + 1]]);
      startReveal();
      applyCam(true);
    } else if (s.phase === 'result') {
      const o = s.option;
      const best = !!o.best;
      const verdict = o.verdict ? t(o.verdict) : best ? ui('verdictBest') : ui('verdictNotBest');
      const last = o.frames[o.frames.length - 1];
      // The "next case" button always sits last, on the right.
      const retryBtn = (primary) => `<button class="btn${primary ? ' btn--primary' : ''}" data-act="retry">↺ ${escapeHtml(ui('tryAgain'))}</button>`;
      const casesBtn = (kind) => `<a class="btn ${kind}" href="#${casesPath}">${escapeHtml(ui('toCases'))}</a>`;
      const nextBtn = (primary) => `<a class="btn${primary ? ' btn--primary' : ''} btn--arrow btn--next" href="#${nextPath}">${escapeHtml(isLast ? ui('openSummary') : ui('nextCase'))}</a>`;
      let actions;
      if (nextPath) actions = `${retryBtn(!best)}${casesBtn('btn--ghost')}${nextBtn(best)}`;
      else actions = best ? `${retryBtn(false)}${casesBtn('btn--primary')}` : `${retryBtn(true)}${casesBtn('btn--ghost')}`;
      stage.innerHTML = `<div class="result">
        <button class="navbtn navbtn--prev" aria-label="${escapeHtml(ui('prev'))}">${CHEV_L}</button>
        <article class="result__card panel ${best ? 'is-best' : 'is-bad'}">
          <div class="result__top">
            ${last ? `<img class="result__thumb" src="${asset(folder, last.image)}" alt=""/>` : ''}
            <div>
              <p class="verdict"><span class="verdict__icon" aria-hidden="true">${best ? '✔' : '↺'}</span>${escapeHtml(verdict)}</p>
              <p class="result__chosen"><span>${escapeHtml(ui('youChose'))}:</span> ${tx(o.label)}</p>
            </div>
          </div>
          <h2 class="result__why">${escapeHtml(ui('why'))}</h2>
          ${explanationHtml(o.explanation)}
          ${best && cs.takeaway ? `<div class="takeaway"><strong>💡 ${escapeHtml(ui('takeaway'))}</strong><p>${tx(cs.takeaway)}</p></div>` : ''}
          ${best ? `<p class="result__honest">${escapeHtml(ui('notMagic'))}</p>` : ''}
          ${best && isLast ? `<p class="result__done">🎉 ${escapeHtml(ui('allDone'))}</p>` : ''}
          <div class="result__actions">${actions}</div>
        </article>
      </div>`;
      const retry = stage.querySelector('[data-act="retry"]');
      retry?.addEventListener('click', () => {
        s.phase = 'choice';
        render(-1);
      });
    }
    stage.querySelector('.navbtn--prev')?.addEventListener('click', (e) => {
      e.stopPropagation();
      prev();
    });
    stage.querySelector('.navbtn--next')?.addEventListener('click', (e) => {
      e.stopPropagation();
      next();
    });
    stage.querySelector('.filmrow__frame')?.addEventListener('click', () => {
      if (swiped) {
        swiped = false;
        return;
      }
      next();
    });
  }

  // ---------------------------------------------------------------- moving
  /** The story or result frame on screen (null on the note, key moment and result). */
  function currentFrame() {
    if (s.phase === 'story') return story[s.i];
    if (s.phase === 'outcome') return s.option.frames[s.j];
    return null;
  }
  /** Moving forward onto a frame that has a time jump shows its black card first. */
  function arrive() {
    s.b = 0;
    const f = currentFrame();
    s.jump = !!(f && t(f.timeJump));
  }
  /** Nothing comes before the first story frame (the title card is in the carousel). */
  function canGoBack() {
    return !(s.phase === 'story' && s.i === 0) && s.phase !== 'note';
  }
  function start() {
    if (story.length) {
      s.phase = 'story';
      s.i = 0;
      arrive();
    } else s.phase = 'choice';
  }

  function pick(id) {
    const o = choice.options.find((x) => x.id === id);
    if (!o) return;
    o.frames = o.frames || [];
    s.option = o;
    if (recordChoice(universe.id, heroId, cs.id, o.id, !!o.best)) trackFirstChoice(cs.id, o.id);
    if (o.frames.length) {
      s.phase = 'outcome';
      s.j = 0;
      arrive();
    } else s.phase = 'result';
    render(1);
  }

  function next() {
    if (s.phase === 'note') {
      markIntroSeen();
      start();
      render(1);
      return;
    }
    if (s.jump) {
      s.jump = false;
      render(1);
      return;
    }
    if ((s.phase === 'story' || s.phase === 'outcome' || s.phase === 'choice') && performance.now() < s.revealUntil) {
      revealAll();
      return;
    }
    if ((s.phase === 'story' || s.phase === 'outcome') && s.b < camSteps(currentFrame()) - 1) {
      s.b++;
      applyCam();
      return;
    }
    if (s.phase === 'story') {
      if (s.i < story.length - 1) {
        s.i++;
        arrive();
      } else s.phase = 'choice';
    } else if (s.phase === 'outcome') {
      if (s.j < s.option.frames.length - 1) {
        s.j++;
        arrive();
      } else s.phase = 'result';
    } else return;
    render(1);
  }

  // Going back never stops on a time-jump card: it lands on the frame itself.
  function prev() {
    s.jump = false;
    if ((s.phase === 'story' || s.phase === 'outcome') && s.b > 0 && camSteps(currentFrame())) {
      s.b--;
      applyCam();
      return;
    }
    s.b = 99; // an earlier frame is shown whole
    if (s.phase === 'story') {
      if (s.i > 0) s.i--;
      else return render(-1); // a jump card on the first frame: show the frame
    } else if (s.phase === 'choice') {
      if (!story.length) return;
      s.phase = 'story';
      s.i = story.length - 1;
    } else if (s.phase === 'outcome') {
      if (s.j > 0) s.j--;
      else s.phase = 'choice';
    } else if (s.phase === 'result') {
      if (s.option.frames.length) {
        s.phase = 'outcome';
        s.j = s.option.frames.length - 1;
      } else s.phase = 'choice';
    } else return;
    render(-1);
  }

  // ---------------------------------------------------------------- input
  function onKey(e) {
    if (document.querySelector('dialog[open]')) return;
    const tag = e.target.tagName;
    if (e.key === 'ArrowRight' || ((e.key === ' ' || e.key === 'Enter') && tag !== 'BUTTON' && tag !== 'A')) {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'Escape') {
      location.hash = '#' + casesPath;
    } else if (s.phase === 'choice' && /^[1-6]$/.test(e.key)) {
      const o = choice.options[Number(e.key) - 1];
      if (o) pick(o.id);
    }
  }
  let sx = null;
  let sy = null;
  const onDown = (e) => {
    sx = e.clientX;
    sy = e.clientY;
    swiped = false;
  };
  const onUp = (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && s.phase !== 'result') {
      swiped = true;
      if (dx < 0) next();
      else prev();
    }
  };
  document.addEventListener('keydown', onKey);
  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointerup', onUp);

  render(1);

  return () => {
    ro.disconnect();
    clearTimeout(jumpTimer);
    document.removeEventListener('keydown', onKey);
  };
}
