// Builds the list of cases in a world by looking at the files in its cases/
// folder, so adding or removing a case is just adding or removing a file.
//
// Each case file says who it belongs to and where it goes in the list:
//   "hero": "dima"   — the character key from universe.json
//   "order": 3       — position in that hero's list (decimals are fine: 2.5)
//
// Used by vite.config.js (live during `npm start`, written into dist/ on build)
// and by tools/validate-content.mjs.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const INDEX_FILE = 'index.json';

/**
 * @param {string} worldDir absolute path of a world folder (the one with universe.json)
 * @returns {{ cases: {id: string, hero: string|null, order: number|null}[], problems: string[] }}
 */
export function readCaseIndex(worldDir) {
  const problems = [];
  const casesDir = join(worldDir, 'cases');
  if (!existsSync(casesDir)) return { cases: [], problems };

  // Older worlds may still list cases in universe.json → use that as a fallback
  // for files that don't say "hero"/"order" themselves.
  const legacy = new Map();
  try {
    const uni = JSON.parse(readFileSync(join(worldDir, 'universe.json'), 'utf8'));
    for (const h of uni.heroes || []) (h.cases || []).forEach((id, i) => legacy.set(id, { hero: h.character, order: i + 1 }));
  } catch {
    /* universe.json problems are reported elsewhere */
  }

  const cases = [];
  for (const file of readdirSync(casesDir)) {
    if (!file.endsWith('.json') || file === INDEX_FILE) continue;
    const id = file.slice(0, -'.json'.length);
    let data;
    try {
      data = JSON.parse(readFileSync(join(casesDir, file), 'utf8'));
    } catch (e) {
      problems.push(`cases/${file} is not valid JSON, so it is skipped: ${e.message}`);
      continue;
    }
    const old = legacy.get(id);
    const hero = data.hero ?? old?.hero ?? null;
    const order = typeof data.order === 'number' ? data.order : (old?.order ?? null);
    cases.push({ id, hero, order });
  }

  // By "order" (cases without one go last), then by file name.
  cases.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.id.localeCompare(b.id));
  return { cases, problems };
}
