// Two looks for the same site:
//   brand — the parent site's look (pastel cards, teal and coral);
//   ink   — "paper and ink", made for the black-and-white illustrations.
// The choice is kept on this device only. index.html applies the saved
// theme before the page is drawn, so there is no flash of the other look.
import { state, ui, escapeHtml } from './content.js';

const KEY = 'trainer-theme';
export const THEMES = ['brand', 'ink'];

function saved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function currentTheme() {
  return document.documentElement.dataset.theme || 'brand';
}

/** After config.json loads: use its default theme unless the visitor picked one. */
export function applyDefaultTheme() {
  const s = saved();
  const def = state.config?.site?.defaultTheme;
  const theme = THEMES.includes(s) ? s : THEMES.includes(def) ? def : 'brand';
  document.documentElement.dataset.theme = theme;
}

export function setTheme(theme) {
  if (!THEMES.includes(theme)) return;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode: the choice just isn't kept */
  }
}

export function toggleTheme() {
  setTheme(currentTheme() === 'ink' ? 'brand' : 'ink');
}

/** The switch button. It names the look you will get by pressing it. */
export function themeButtonHtml(extraClass = '') {
  const next = currentTheme() === 'ink' ? 'themeBrand' : 'themeInk';
  return `<button class="theme-btn ${extraClass}" data-theme-toggle title="${escapeHtml(ui('themeHint'))}">
    <span class="theme-btn__swatch" aria-hidden="true"></span>${escapeHtml(ui(next))}</button>`;
}

/** Wires every switch button inside root; onChange re-renders the page. */
export function bindThemeButtons(root, onChange) {
  root.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      toggleTheme();
      onChange?.();
    }),
  );
}
