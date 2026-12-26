// The "full screen" button for phones held sideways, where the browser's own
// bars take about a quarter of the height (shown by phone-landscape.css).
//   Android, iPad: real full screen, locked to landscape where possible.
//   iPhone: Safari gives web pages no full screen, so the button explains how
//   to put the game on the Home Screen, where it opens without any bars.
//   Already opened from the Home Screen: no button.
import { ui, escapeHtml } from './content.js';

const root = document.documentElement;
const request = root.requestFullscreen || root.webkitRequestFullscreen;
const canFullscreen = !!request && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const isIPhone = /iPhone|iPod/.test(navigator.userAgent);
const isInstalled = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const current = () => document.fullscreenElement || document.webkitFullscreenElement;

const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fs-btn__in" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="fs-btn__out" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';

export function fullscreenButtonHtml() {
  if (isInstalled() || (!canFullscreen && !isIPhone)) return '';
  return `<button class="btn-icon fs-btn" type="button" data-fullscreen aria-label="${escapeHtml(ui('fullscreen'))}">${ICON}</button>`;
}

export function bindFullscreenButtons(el) {
  el.querySelectorAll('[data-fullscreen]').forEach((b) => b.addEventListener('click', canFullscreen ? toggle : openSteps));
}

async function toggle() {
  try {
    if (current()) {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      return;
    }
    await request.call(root, { navigationUI: 'hide' });
    await screen.orientation?.lock?.('landscape');
  } catch {
    /* refused, or this device can't lock the orientation: the game still works */
  }
}

function openSteps() {
  const d = document.createElement('dialog');
  d.className = 'modal modal--homescreen';
  const steps = ['homeStep1', 'homeStep2', 'homeStep3'].map((k) => `<li>${escapeHtml(ui(k))}</li>`).join('');
  d.innerHTML = `<div class="modal__panel">
    <h2>${escapeHtml(ui('homeTitle'))}</h2>
    <p>${escapeHtml(ui('homeText'))}</p>
    <ol class="homesteps">${steps}</ol>
    <button class="modal__close" value="close">${escapeHtml(ui('close'))}</button>
  </div>`;
  document.body.appendChild(d);
  d.querySelector('.modal__close').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => e.target === d && d.close());
  d.addEventListener('close', () => d.remove());
  d.showModal();
}
