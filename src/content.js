// Loads everything from the content/ folder. Nothing about heroes, cases or
// worlds is written in the code: it all comes from these data files.

const BASE = 'content/';
const cache = new Map();

async function getJSON(path) {
  if (!cache.has(path)) {
    cache.set(
      path,
      fetch(BASE + path, { cache: 'no-cache' })
        .then((r) => {
          if (!r.ok) throw new Error(`${r.status} ${path}`);
          return r.json();
        })
        .catch((e) => {
          cache.delete(path); // try again next time, e.g. after the file is put back
          throw e;
        }),
    );
  }
  return cache.get(path);
}

export const state = {
  config: null,
  ui: {},
  lang: 'ru',
};

const LANG_KEY = 'trainer-lang';

export async function loadConfig() {
  state.config = await getJSON('config.json');
  const langs = state.config.languages || ['ru'];
  const saved = localStorage.getItem(LANG_KEY);
  state.lang = langs.includes(saved) ? saved : state.config.defaultLanguage || langs[0];
  await loadUi();
}

async function loadUi() {
  state.ui = await getJSON(`ui/${state.lang}.json`);
  document.documentElement.lang = state.lang;
}

export async function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem(LANG_KEY, lang);
  await loadUi();
}

/** A text in the data can be a plain string or { "ru": "...", "en": "..." }. */
export function t(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    return value[state.lang] ?? value[state.config?.defaultLanguage] ?? Object.values(value)[0] ?? '';
  }
  return String(value);
}

/** An interface word from content/ui/<lang>.json, with {placeholders}. */
export function ui(key, vars = {}) {
  let s = state.ui[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

export function universeList() {
  return state.config.universes || [];
}

export async function loadUniverse(id) {
  const entry = universeList().find((u) => u.id === id);
  if (!entry || entry.status !== 'open') return null;
  const data = await getJSON(`${entry.folder}/universe.json`);
  return { ...data, id, folder: entry.folder };
}

/**
 * The cases in a world's cases/ folder: [{ id, hero, order }], already sorted.
 * The list is made from the files themselves (see tools/case-index.mjs), so
 * adding or deleting a case file is all it takes.
 */
export async function loadCaseIndex(universe) {
  try {
    return await getJSON(`${universe.folder}/cases/index.json`);
  } catch (e) {
    console.warn(`No case list for ${universe.folder}.`, e);
    return [];
  }
}

/** Ids of one hero's cases, in order. */
export async function heroCaseIds(universe, heroId) {
  return (await loadCaseIndex(universe)).filter((c) => c.hero === heroId).map((c) => c.id);
}

export async function loadCase(universe, caseId) {
  return getJSON(`${universe.folder}/cases/${caseId}.json`);
}

/**
 * Loads a hero's cases in order and quietly skips any that are missing or
 * broken, so one bad file does not take down the whole list.
 * Returns [{ id, data }] for the cases that loaded.
 */
export async function loadCases(universe, ids = []) {
  const results = await Promise.all(
    ids.map((id) =>
      loadCase(universe, id).then(
        (data) => ({ id, data }),
        (e) => {
          console.warn(`Case "${id}" was skipped: content/${universe.folder}/cases/${id}.json is missing or broken.`, e);
          return null;
        },
      ),
    ),
  );
  return results.filter(Boolean);
}

/** Paths inside a world's files are relative to that world's folder. */
export function asset(folder, path) {
  if (!path) return '';
  if (/^(https?:|data:|\/)/.test(path)) return path;
  return `${BASE}${folder ? folder + '/' : ''}${path}`;
}

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** Escaped text for HTML, from a data value. */
export const tx = (v) => escapeHtml(t(v));
