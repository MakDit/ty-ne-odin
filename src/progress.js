// Remembers, on this device only, which cases were played and which options
// were tried. No accounts, nothing is sent anywhere.
const KEY = 'trainer-progress-v1';
const INTRO_KEY = 'trainer-intro-seen';

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function write(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* private mode: progress just isn't kept */
  }
}

const key = (u, h, c) => `${u}/${h}/${c}`;

/** { tried: [optionId…], best, done, first } — first is the very first option picked. */
export function getCaseProgress(u, h, c) {
  return read()[key(u, h, c)] || { tried: [], best: false };
}

/** Records a pick. Returns true if this was the first pick ever in this case on this device. */
export function recordChoice(u, h, c, optionId, isBest) {
  const data = read();
  const k = key(u, h, c);
  const p = data[k] || { tried: [], best: false };
  const isFirst = !p.first && p.tried.length === 0;
  if (!p.first) p.first = p.tried[0] || optionId;
  if (!p.tried.includes(optionId)) p.tried.push(optionId);
  if (isBest) p.best = true;
  p.done = true;
  data[k] = p;
  write(data);
  return isFirst;
}

/** "Reset progress" in the adults' window: forgets every case and the first-visit note. */
export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(INTRO_KEY);
  } catch {
    /* nothing to forget */
  }
}

export function introSeen() {
  try {
    return localStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return true;
  }
}

export function markIntroSeen() {
  try {
    localStorage.setItem(INTRO_KEY, '1');
  } catch {
    /* fine */
  }
}
