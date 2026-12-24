// Checks the content files before every build, so a typo in a case file is
// caught with a clear message instead of a broken page.
// Run alone with: npm run validate
import { existsSync, readFileSync } from 'node:fs';
import { readCaseIndex } from './case-index.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const content = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'content');
const problems = [];
const warn = [];

function load(rel) {
  const file = join(content, rel);
  if (!existsSync(file)) {
    problems.push(`Missing file: content/${rel}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    problems.push(`content/${rel} is not valid JSON: ${e.message}`);
    return null;
  }
}

function image(base, rel, where) {
  if (!rel) return problems.push(`${where}: no "image" given`);
  if (/^https?:/.test(rel)) return;
  if (!existsSync(join(content, base, rel))) problems.push(`${where}: picture not found: content/${base}/${rel}`);
}

const hasText = (v) => (typeof v === 'string' ? v.trim() !== '' : v && typeof v === 'object' && Object.values(v).some((s) => String(s).trim()));

function frame(base, f, where, characters) {
  if (!f) return problems.push(`${where}: frame is missing`);
  image(base, f.image, where);
  if (f.timeJump !== undefined && !hasText(f.timeJump)) problems.push(`${where}: "timeJump" must be a text like "Через неделю…" (or remove it)`);
  (f.bubbles || []).forEach((b, i) => {
    const w = `${where}, bubble ${i + 1}`;
    if (!hasText(b.text)) problems.push(`${w}: empty text`);
    if (!['speech', 'thought', 'sfx', 'shout', 'whisper'].includes(b.type || 'speech')) problems.push(`${w}: unknown type "${b.type}"`);
    if (b.who && !characters[b.who]) problems.push(`${w}: unknown character "${b.who}"`);
    for (const k of ['x', 'y']) if (b[k] !== undefined && (typeof b[k] !== 'number' || b[k] < 0 || b[k] > 100)) problems.push(`${w}: "${k}" must be a number 0-100`);
    if (b.size !== undefined && !['s', 'l', 'xl'].includes(b.size)) problems.push(`${w}: "size" must be "s", "l" or "xl"`);
  });
  if (f.shots !== undefined) {
    if (!Array.isArray(f.shots)) problems.push(`${where}: "shots" must be a list`);
    else
      f.shots.forEach((r, i) => {
        const w = `${where}, zoom shot ${i + 1}`;
        if (typeof r.w !== 'number' || r.w < 15 || r.w > 100) problems.push(`${w}: "w" must be a number 15-100`);
        for (const k of ['x', 'y']) if (typeof r[k] !== 'number' || r[k] < 0 || r[k] > 100) problems.push(`${w}: "${k}" must be a number 0-100`);
        if (r.line !== undefined && !(f.bubbles || [])[r.line]) problems.push(`${w}: "line" ${r.line} is not a bubble on this frame`);
      });
  }
}

const config = load('config.json');
if (config) {
  const langs = config.languages || ['ru'];
  for (const l of langs) load(`ui/${l}.json`);
  for (const u of config.universes || []) {
    if (u.status !== 'open') continue;
    const base = u.folder;
    const uni = load(`${base}/universe.json`);
    if (!uni) continue;
    const characters = uni.characters || {};
    const heroes = new Map((uni.heroes || []).map((h) => [h.character, h]));
    for (const h of uni.heroes || []) {
      if (!characters[h.character]) problems.push(`${base}: hero "${h.character}" is not in "characters"`);
    }

    // Cases come from the files in the cases/ folder (see tools/case-index.mjs).
    const index = readCaseIndex(join(content, base));
    for (const p of index.problems) problems.push(`content/${base}/${p}`);
    const perHero = new Map();
    for (const { id, hero, order } of index.cases) {
      const rel = `${base}/cases/${id}.json`;
      const where = `content/${rel}`;
      if (!hero) {
        problems.push(`${where}: no "hero". Add e.g. "hero": "${[...heroes.keys()][0] || 'dima'}" so the site knows whose case it is`);
        continue;
      }
      if (!heroes.has(hero)) {
        problems.push(`${where}: "hero": "${hero}" is not a hero in ${base}/universe.json (heroes: ${[...heroes.keys()].join(', ')})`);
        continue;
      }
      if (order == null) warn.push(`${where}: no "order", so it is shown after ${hero}'s numbered cases`);
      perHero.set(hero, (perHero.get(hero) || 0) + 1);
      const c = load(rel);
      if (!c) continue;
      if (c.id !== id) problems.push(`${where}: "id" should be "${id}" (the same as the file name)`);
      (c.frames || []).forEach((f, i) => frame(base, f, `${where}, frame ${i + 1}`, characters));
      if (!c.choice) {
        problems.push(`${where}: no "choice"`);
        continue;
      }
      frame(base, c.choice.frame, `${where}, key moment`, characters);
      const opts = c.choice.options || [];
      if (opts.length < 2 || opts.length > 4) problems.push(`${where}: needs 2 to 4 options, has ${opts.length}`);
      const best = opts.filter((o) => o.best).length;
      if (best !== 1) problems.push(`${where}: exactly one option must have "best": true (found ${best})`);
      const ids = new Set();
      opts.forEach((o, i) => {
        const w = `${where}, option ${i + 1}`;
        if (!o.id) problems.push(`${w}: no "id"`);
        if (ids.has(o.id)) problems.push(`${w}: id "${o.id}" used twice`);
        ids.add(o.id);
        if (!hasText(o.label)) problems.push(`${w}: no "label"`);
        if (!hasText(o.explanation)) problems.push(`${w}: no "explanation"`);
        const n = (o.frames || []).length;
        if (n < 1 || n > 2) warn.push(`${w}: usually has 1 or 2 result frames (has ${n})`);
        (o.frames || []).forEach((f, j) => frame(base, f, `${w}, result frame ${j + 1}`, characters));
      });
    }
    for (const h of uni.heroes || []) {
      const n = perHero.get(h.character) || 0;
      if (h.playable && !n) warn.push(`${base}: playable hero "${h.character}" has no cases yet`);
      if (!h.playable && n) warn.push(`${base}: hero "${h.character}" has ${n} case(s) but is not "playable" in universe.json, so they are not shown yet`);
    }
  }
}

for (const w of warn) console.warn('Note: ' + w);
if (problems.length) {
  console.error(`\nContent check found ${problems.length} problem(s):`);
  for (const p of problems) console.error(' - ' + p);
  process.exit(1);
}
console.log('Content check passed.');
