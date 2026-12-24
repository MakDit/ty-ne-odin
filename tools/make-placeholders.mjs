// Generates simple comic-style SVG stand-in pictures for the sample content.
// The real illustrations (made in Gemini) simply replace these files, or the
// "image" paths in the case files are pointed at the new pictures.
// Run with: npm run placeholders
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'content');
const W = 1600;
const H = 900;
const INK = '#1d1a2b';

// ---------------------------------------------------------------- characters
// Colours follow the person's sample Gemini frame: school uniform (white shirt,
// maroon tie, dark trousers/skirts) in a warm, sepia-toned palette.
const CAST = {
  dima: { skin: '#f0c8a2', hair: '#7a5232', hairStyle: 'spiky', top: '#f6f1e6', pants: '#2f2d38', tie: '#6e1f2a', backpack: '#8a6a4a' },
  pasha: { skin: '#e9b892', hair: '#2b2220', hairStyle: 'short', top: '#3a3f55', pants: '#26252e', tie: '#3a3f55', tall: 1.1 },
  olya: { skin: '#f4d0b2', hair: '#9a5a32', hairStyle: 'ponytail', top: '#45404f', pants: '#2f2d38', collar: true },
  kostya: { skin: '#e0ad88', hair: '#4a3a2a', hairStyle: 'buzz', top: '#7b7568', pants: '#2c2b33', tall: 1.05 },
  artyom: { skin: '#eec39c', hair: '#b08a4a', hairStyle: 'short', top: '#5d6577', pants: '#2c2b33', tall: 1.04 },
  teacher: { skin: '#eec6a4', hair: '#5a3c2e', hairStyle: 'bun', top: '#8a4f45', pants: '#33303e', adult: true, glasses: true },
  mom: { skin: '#f1cbae', hair: '#7a3f22', hairStyle: 'bob', top: '#c99a4a', pants: '#3a4258', adult: true },
};

function eyesAndMouth(cx, cy, r, dir, mood) {
  const ex = cx + dir * r * 0.18;
  const e1 = ex - r * 0.33;
  const e2 = ex + r * 0.33;
  const ey = cy - r * 0.05;
  const my = cy + r * 0.42;
  let s = '';
  const brow = (a, b) =>
    `<path d="M${e1 - 14} ${ey - 22 + a} L${e1 + 14} ${ey - 22 + b} M${e2 - 14} ${ey - 22 + b} L${e2 + 14} ${ey - 22 + a}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const dots = `<circle cx="${e1}" cy="${ey}" r="6.5" fill="${INK}"/><circle cx="${e2}" cy="${ey}" r="6.5" fill="${INK}"/>`;
  const closed = `<path d="M${e1 - 10} ${ey + 2} Q${e1} ${ey - 9} ${e1 + 10} ${ey + 2} M${e2 - 10} ${ey + 2} Q${e2} ${ey - 9} ${e2 + 10} ${ey + 2}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  switch (mood) {
    case 'smile':
      s += dots + `<path d="M${ex - 18} ${my - 4} Q${ex} ${my + 14} ${ex + 18} ${my - 4}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      break;
    case 'calm':
      s += dots + brow(0, 0) + `<path d="M${ex - 14} ${my} Q${ex} ${my + 7} ${ex + 14} ${my}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      break;
    case 'sad':
      s += dots + brow(-6, 6) + `<path d="M${ex - 16} ${my + 8} Q${ex} ${my - 8} ${ex + 16} ${my + 8}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      break;
    case 'cry':
      s += closed + brow(-6, 6) + `<path d="M${ex - 16} ${my + 8} Q${ex} ${my - 8} ${ex + 16} ${my + 8}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M${e1} ${ey + 10} q-6 16 0 22 q6 -6 0 -22" fill="#7cc8ff" stroke="${INK}" stroke-width="2"/>`;
      break;
    case 'worried':
      s += dots + brow(-8, 4) + `<ellipse cx="${ex}" cy="${my + 2}" rx="8" ry="10" fill="${INK}"/>` +
        `<path d="M${cx + dir * r * 0.85} ${cy - r * 0.55} q-7 14 0 20 q7 -6 0 -20" fill="#9fdcff" stroke="${INK}" stroke-width="2.5"/>`;
      break;
    case 'smirk':
      s += dots + brow(4, -4) + `<path d="M${ex - 16} ${my + 2} Q${ex + 4} ${my + 8} ${ex + 20} ${my - 8}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      break;
    case 'laugh':
      s += closed + `<path d="M${ex - 22} ${my - 6} L${ex + 22} ${my - 6} Q${ex + 18} ${my + 22} ${ex} ${my + 22} Q${ex - 18} ${my + 22} ${ex - 22} ${my - 6} Z" fill="#7a1f2b" stroke="${INK}" stroke-width="4"/>`;
      break;
    case 'fake':
      s += dots + brow(-6, 6) + `<path d="M${ex - 20} ${my - 4} Q${ex} ${my + 12} ${ex + 20} ${my - 4}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M${cx - dir * r * 0.8} ${cy - r * 0.5} q-7 14 0 20 q7 -6 0 -20" fill="#9fdcff" stroke="${INK}" stroke-width="2.5"/>`;
      break;
    case 'angry':
      s += dots + brow(10, -8) + `<rect x="${ex - 18}" y="${my - 6}" width="36" height="14" rx="4" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
        `<path d="M${cx + dir * r * 0.75} ${cy - r * 0.8} l10 -10 m-4 14 l14 -4" stroke="#e03030" stroke-width="5" stroke-linecap="round"/>`;
      break;
    case 'bored':
      s += `<path d="M${e1 - 10} ${ey} L${e1 + 10} ${ey} M${e2 - 10} ${ey} L${e2 + 10} ${ey}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M${ex - 14} ${my + 2} L${ex + 14} ${my + 2}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
      break;
    default:
      s += dots + `<path d="M${ex - 14} ${my + 2} L${ex + 14} ${my + 2}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return s;
}

function hair(style, cx, cy, r, color, dir) {
  const st = `fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
  switch (style) {
    case 'spiky':
      return `<path d="M${cx - r - 2} ${cy - 5} L${cx - r + 6} ${cy - r * 0.9} L${cx - r * 0.55} ${cy - r * 0.75} L${cx - r * 0.4} ${cy - r * 1.35} L${cx - r * 0.05} ${cy - r * 0.95} L${cx + r * 0.2} ${cy - r * 1.4} L${cx + r * 0.45} ${cy - r * 0.95} L${cx + r * 0.85} ${cy - r * 1.2} L${cx + r * 0.8} ${cy - r * 0.6} L${cx + r + 2} ${cy - 5} Q${cx} ${cy - r * 1.0} ${cx - r - 2} ${cy - 5} Z" ${st}/>`;
    case 'ponytail':
      return `<ellipse cx="${cx - dir * r * 1.05}" cy="${cy + r * 0.1}" rx="${r * 0.35}" ry="${r * 0.75}" ${st}/>` +
        `<path d="M${cx - r - 3} ${cy + 5} Q${cx - r} ${cy - r * 1.15} ${cx} ${cy - r * 1.08} Q${cx + r} ${cy - r * 1.15} ${cx + r + 3} ${cy + 5} Q${cx + dir * r * 0.4} ${cy - r * 0.55} ${cx - r - 3} ${cy + 5} Z" ${st}/>`;
    case 'bun':
      return `<circle cx="${cx}" cy="${cy - r * 1.1}" r="${r * 0.38}" ${st}/>` +
        `<path d="M${cx - r - 3} ${cy + 8} Q${cx - r} ${cy - r * 1.1} ${cx} ${cy - r * 1.05} Q${cx + r} ${cy - r * 1.1} ${cx + r + 3} ${cy + 8} Q${cx} ${cy - r * 0.6} ${cx - r - 3} ${cy + 8} Z" ${st}/>`;
    case 'bob':
      return `<path d="M${cx - r - 10} ${cy + r * 0.75} Q${cx - r - 14} ${cy - r * 1.2} ${cx} ${cy - r * 1.1} Q${cx + r + 14} ${cy - r * 1.2} ${cx + r + 10} ${cy + r * 0.75} L${cx + r * 0.75} ${cy + r * 0.7} Q${cx + r * 0.8} ${cy - r * 0.45} ${cx + dir * r * 0.2} ${cy - r * 0.55} Q${cx - r * 0.8} ${cy - r * 0.45} ${cx - r * 0.75} ${cy + r * 0.7} Z" ${st}/>`;
    case 'buzz':
      return `<path d="M${cx - r} ${cy - 4} Q${cx - r} ${cy - r * 1.05} ${cx} ${cy - r * 1.04} Q${cx + r} ${cy - r * 1.05} ${cx + r} ${cy - 4} Q${cx} ${cy - r * 0.7} ${cx - r} ${cy - 4} Z" ${st}/>`;
    default:
      return `<path d="M${cx - r - 3} ${cy + 2} Q${cx - r} ${cy - r * 1.2} ${cx + dir * 6} ${cy - r * 1.1} Q${cx + r} ${cy - r * 1.15} ${cx + r + 3} ${cy + 2} L${cx + r * 0.7} ${cy - r * 0.45} L${cx + dir * r * 0.4} ${cy - r * 0.35} L${cx} ${cy - r * 0.55} L${cx - dir * r * 0.35} ${cy - r * 0.38} L${cx - r * 0.7} ${cy - r * 0.5} Z" ${st}/>`;
  }
}

const ARM = {
  down: (d) => [[d * 18, 70], [d * 14, 140]],
  hip: (d) => [[d * 70, 60], [d * 24, 120]],
  point: (d, f) => [[f * 80, 15], [f * 175, -5]],
  reach: (d, f) => [[f * 70, -10], [f * 150, -70]],
  up: (d) => [[d * 45, -70], [d * 60, -160]],
  phone: (d, f) => [[d * 30, 80], [f * 45, 50]],
  wave: (d) => [[d * 70, -20], [d * 75, -120]],
  hold: (d, f) => [[d * 30, 75], [f * 60, 85]],
  shoulder: (d, f) => [[f * 80, 0], [f * 165, 0]],
  cross: (d) => [[d * 30, 80], [-d * 40, 60]],
};

function figure(name, o) {
  const c = { ...CAST[name], ...o };
  const s = c.s ?? 1;
  const f = c.dir ?? 1; // facing
  const tall = c.tall ?? 1;
  const adult = c.adult;
  const k = s * tall * (adult ? 1.22 : 1);
  const x = c.x;
  const y = c.y;
  const legTop = y - 150 * k;
  const torsoTop = y - (adult ? 330 : 300) * k;
  const torsoW = (adult ? 140 : 128) * s;
  const r = 60 * s;
  const headCy = torsoTop - r * 0.95;
  const sw = 6;
  const mood = c.mood ?? 'neutral';
  let g = `<g opacity="${c.opacity ?? 1}">`;
  // shadow
  if (!c.sitting) g += `<ellipse cx="${x}" cy="${y + 6}" rx="${90 * s}" ry="${14 * s}" fill="#000" opacity=".15"/>`;
  // backpack behind body
  if (c.backpack && c.bag !== false) {
    g += `<rect x="${x - f * torsoW * 0.5 - f * 40 * s - 32 * s}" y="${torsoTop + 20 * s}" width="${64 * s}" height="${120 * s}" rx="${18 * s}" fill="${c.backpack}" stroke="${INK}" stroke-width="${sw}"/>`;
  }
  // legs
  if (!c.sitting) {
    const lw = 38 * s;
    const step = c.walk ? 26 * s : 0;
    g += `<path d="M${x - 30 * s} ${legTop} L${x - 30 * s - step} ${y}" stroke="${INK}" stroke-width="${lw + sw * 2}" stroke-linecap="round"/>`;
    g += `<path d="M${x + 30 * s} ${legTop} L${x + 30 * s + step} ${y}" stroke="${INK}" stroke-width="${lw + sw * 2}" stroke-linecap="round"/>`;
    g += `<path d="M${x - 30 * s} ${legTop} L${x - 30 * s - step} ${y}" stroke="${c.pants}" stroke-width="${lw}" stroke-linecap="round"/>`;
    g += `<path d="M${x + 30 * s} ${legTop} L${x + 30 * s + step} ${y}" stroke="${c.pants}" stroke-width="${lw}" stroke-linecap="round"/>`;
  }
  // torso
  const tb = c.sitting ? torsoTop + 170 * k : legTop + 14 * s;
  g += `<path d="M${x - torsoW / 2} ${tb} L${x - torsoW / 2 + 6} ${torsoTop + 22 * s} Q${x - torsoW / 2 + 10} ${torsoTop} ${x - torsoW / 2 + 34 * s} ${torsoTop} L${x + torsoW / 2 - 34 * s} ${torsoTop} Q${x + torsoW / 2 - 10} ${torsoTop} ${x + torsoW / 2 - 6} ${torsoTop + 22 * s} L${x + torsoW / 2} ${tb} Z" fill="${c.top}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  if (c.tie || c.collar) {
    g += `<path d="M${x - 26 * s} ${torsoTop + 2} L${x} ${torsoTop + 26 * s} L${x + 26 * s} ${torsoTop + 2}" fill="#fbf8f2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  }
  if (c.tie) {
    g += `<path d="M${x - 9 * s} ${torsoTop + 16 * s} L${x + 9 * s} ${torsoTop + 16 * s} L${x + 13 * s} ${torsoTop + 120 * s} L${x} ${torsoTop + 138 * s} L${x - 13 * s} ${torsoTop + 120 * s} Z" fill="${c.tie}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  }
  if (c.backpack && c.bag !== false) {
    g += `<path d="M${x - f * torsoW * 0.18} ${torsoTop + 4} L${x - f * torsoW * 0.28} ${torsoTop + 110 * s}" stroke="${c.backpack}" stroke-width="${12 * s}"/>`;
  }
  // arms
  const shY = torsoTop + 26 * s;
  const arms = [
    [-1, c.armL ?? 'down'],
    [1, c.armR ?? 'down'],
  ];
  for (const [side, pose] of arms) {
    const sx = x + side * (torsoW / 2 - 10 * s);
    const pts = ARM[pose](side, f).map(([px, py]) => [sx + px * s, shY + py * s]);
    const d = `M${sx} ${shY} Q${pts[0][0]} ${pts[0][1]} ${pts[1][0]} ${pts[1][1]}`;
    g += `<path d="${d}" stroke="${INK}" stroke-width="${30 * s + sw * 2}" fill="none" stroke-linecap="round"/>`;
    g += `<path d="${d}" stroke="${c.top}" stroke-width="${30 * s}" fill="none" stroke-linecap="round"/>`;
    g += `<circle cx="${pts[1][0]}" cy="${pts[1][1]}" r="${17 * s}" fill="${c.skin}" stroke="${INK}" stroke-width="${sw - 1}"/>`;
    if (pose === 'phone' && side === 1) {
      g += `<rect x="${pts[1][0] - 18 * s}" y="${pts[1][1] - 50 * s}" width="${36 * s}" height="${62 * s}" rx="6" fill="#222" stroke="${INK}" stroke-width="4"/><rect x="${pts[1][0] - 12 * s}" y="${pts[1][1] - 44 * s}" width="${24 * s}" height="${44 * s}" fill="#9fe0ff"/>`;
    }
  }
  // head
  g += `<rect x="${x - 16 * s}" y="${torsoTop - 22 * s}" width="${32 * s}" height="${30 * s}" fill="${c.skin}" stroke="${INK}" stroke-width="${sw - 1}"/>`;
  g += `<circle cx="${x}" cy="${headCy}" r="${r}" fill="${c.skin}" stroke="${INK}" stroke-width="${sw}"/>`;
  g += `<circle cx="${x - f * r * 0.92}" cy="${headCy + 6}" r="${r * 0.2}" fill="${c.skin}" stroke="${INK}" stroke-width="4"/>`;
  g += hair(c.hairStyle, x, headCy, r, c.hair, f);
  g += eyesAndMouth(x, headCy, r, f, mood);
  if (c.glasses) {
    const ex = x + f * r * 0.18;
    g += `<g fill="none" stroke="${INK}" stroke-width="4"><circle cx="${ex - r * 0.33}" cy="${headCy - r * 0.05}" r="16"/><circle cx="${ex + r * 0.33}" cy="${headCy - r * 0.05}" r="16"/><path d="M${ex - r * 0.33 + 16} ${headCy - r * 0.05} L${ex + r * 0.33 - 16} ${headCy - r * 0.05}"/></g>`;
  }
  if (c.blush) g += `<ellipse cx="${x + f * r * 0.55}" cy="${headCy + r * 0.25}" rx="12" ry="7" fill="#ff8a8a" opacity=".6"/>`;
  g += '</g>';
  return g;
}

function crowd(xs, y, s = 0.75, opacity = 0.55) {
  const tones = ['#9aa3b5', '#b59aa7', '#9ab5a3', '#b5ad9a', '#a39ab5'];
  return xs
    .map((x, i) =>
      figure('kostya', {
        x, y, s, dir: i % 2 ? -1 : 1, top: tones[i % tones.length], hair: i % 2 ? '#3a2e2a' : '#7a5a3a',
        hairStyle: ['short', 'ponytail', 'buzz', 'bob', 'spiky'][i % 5], mood: 'laugh', opacity, tall: 1,
      }),
    )
    .join('');
}

// ---------------------------------------------------------------- props & fx
const fx = {
  burst: (x, y, r = 120, color = '#ffe14d') => {
    let p = '';
    const n = 14;
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n;
      const rr = i % 2 ? r * 0.6 : r;
      p += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)} `;
    }
    return `<path d="${p}Z" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  },
  speed: (x, y, w, n = 5) =>
    Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 26} l${w} 0" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join(''),
  backpack: (x, y, rot = -20, color = '#f0a020') =>
    `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 45}" y="${y - 60}" width="90" height="120" rx="22" fill="${color}" stroke="${INK}" stroke-width="6"/><rect x="${x - 30}" y="${y}" width="60" height="40" rx="8" fill="#d8881a" stroke="${INK}" stroke-width="5"/><path d="M${x - 20} ${y - 60} q20 -35 40 0" stroke="${INK}" stroke-width="6" fill="none"/></g>`,
  tray: (x, y, rot = 0) =>
    `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 80}" y="${y - 12}" width="160" height="24" rx="6" fill="#c8ccd6" stroke="${INK}" stroke-width="5"/><circle cx="${x - 30}" cy="${y - 26}" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${x - 30}" cy="${y - 30}" r="10" fill="#e0a040"/><rect x="${x + 20}" y="${y - 55}" width="30" height="42" rx="5" fill="#ff9a4d" stroke="${INK}" stroke-width="5"/></g>`,
  heart: (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 18 C-30 -8 -18 -34 0 -18 C18 -34 30 -8 0 18Z" fill="#ff6b8a" stroke="${INK}" stroke-width="4"/>`,
  question: (x, y) => `<text x="${x}" y="${y}" font-family="Arial Black, Arial" font-weight="900" font-size="90" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">?</text>`,
  zzz: (x, y) => `<text x="${x}" y="${y}" font-family="Arial Black, Arial" font-weight="900" font-size="48" fill="#fff" stroke="${INK}" stroke-width="4" paint-order="stroke">...</text>`,
};

// ---------------------------------------------------------------- backgrounds
const defs = (tint) => `<defs>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5" cy="5" r="3.2" fill="${tint}" opacity=".22"/></pattern>
<radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".28"/></radialGradient>
</defs>`;

const BG = {
  corridor: () => `
<rect width="${W}" height="${H}" fill="#efdcb8"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect y="0" width="${W}" height="60" fill="#e4cc9f"/>
${[60, 1080].map((x) => `<rect x="${x}" y="120" width="300" height="200" rx="4" fill="#b8875a" stroke="${INK}" stroke-width="6"/><rect x="${x + 25}" y="140" width="110" height="80" fill="#f8f2e4" stroke="${INK}" stroke-width="3" transform="rotate(-3 ${x + 80} 180)"/><rect x="${x + 160}" y="150" width="110" height="140" fill="#f8f2e4" stroke="${INK}" stroke-width="3"/><rect x="${x + 40}" y="235" width="90" height="60" fill="#f3e7c8" stroke="${INK}" stroke-width="3"/>`).join('')}
${[480, 800].map((x) => `<rect x="${x}" y="150" width="190" height="440" fill="#d8c09a" stroke="${INK}" stroke-width="6"/><rect x="${x + 50}" y="190" width="90" height="34" fill="#f8f2e4" stroke="${INK}" stroke-width="3"/><circle cx="${x + 160}" cy="400" r="8" fill="${INK}"/>`).join('')}
<rect y="420" width="${W}" height="210" fill="#c29262"/><path d="M0 420 H${W} M0 440 H${W}" stroke="${INK}" stroke-width="5"/>
<rect y="630" width="${W}" height="${H - 630}" fill="#a87a55"/><path d="M0 630 H${W}" stroke="${INK}" stroke-width="6"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 200} ${H} L${800 + (i - 4) * 60} 630" stroke="#8d6444" stroke-width="4"/>`).join('')}`,
  classroom: () => `
<rect width="${W}" height="${H}" fill="#e9f0d8"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="330" y="90" width="940" height="330" rx="10" fill="#2f6b4f" stroke="${INK}" stroke-width="8"/><rect x="330" y="420" width="940" height="20" fill="#a0764a" stroke="${INK}" stroke-width="5"/>
<path d="M420 180 q60 -40 120 0 t120 0 M420 260 h300 M820 200 l120 0" stroke="#fff" stroke-width="6" opacity=".7" fill="none"/>
<circle cx="1420" cy="160" r="70" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M1420 160 v-45 M1420 160 h32" stroke="${INK}" stroke-width="6"/>
<rect y="650" width="${W}" height="${H - 650}" fill="#b9895c"/><path d="M0 650 H${W}" stroke="${INK}" stroke-width="6"/>`,
  office: () => `
<rect width="${W}" height="${H}" fill="#f3e4d4"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="80" y="90" width="320" height="420" fill="#c08a58" stroke="${INK}" stroke-width="6"/>
${[0, 1, 2].map((r) => `<path d="M80 ${210 + r * 120} H400" stroke="${INK}" stroke-width="6"/>` + [0, 1, 2, 3, 4].map((b) => `<rect x="${100 + b * 56}" y="${120 + r * 120}" width="40" height="84" fill="${['#e05a5a', '#4f8fc0', '#3fae6a', '#e8b730', '#8c56c9'][(b + r) % 5]}" stroke="${INK}" stroke-width="4"/>`).join('')).join('')}
<rect x="1180" y="110" width="300" height="220" rx="8" fill="#bfe3f5" stroke="${INK}" stroke-width="6"/><path d="M1330 110 v220" stroke="${INK}" stroke-width="5"/>
<rect y="640" width="${W}" height="${H - 640}" fill="#9a7a62"/><path d="M0 640 H${W}" stroke="${INK}" stroke-width="6"/>
<path d="M1460 640 l-30 -110 h80 z" fill="#c0603a" stroke="${INK}" stroke-width="5"/><circle cx="1470" cy="490" r="60" fill="#3fae6a" stroke="${INK}" stroke-width="5"/>`,
  canteen: () => `
<rect width="${W}" height="${H}" fill="#e7f1f3"/>
${Array.from({ length: 16 }, (_, i) => Array.from({ length: 6 }, (_, j) => `<rect x="${i * 100}" y="${j * 100}" width="100" height="100" fill="none" stroke="#c4d8dc" stroke-width="3"/>`).join('')).join('')}
<rect x="1050" y="250" width="550" height="200" fill="#d6dde6" stroke="${INK}" stroke-width="6"/><rect x="1050" y="230" width="550" height="30" fill="#a6b2c2" stroke="${INK}" stroke-width="5"/>
${[1110, 1250, 1390, 1530].map((x) => `<ellipse cx="${x}" cy="230" rx="50" ry="16" fill="#eee" stroke="${INK}" stroke-width="4"/>`).join('')}
<rect y="600" width="${W}" height="${H - 600}" fill="#b7c4cf"/><path d="M0 600 H${W}" stroke="${INK}" stroke-width="6"/>`,
  bedroom: () => `
<rect width="${W}" height="${H}" fill="#4a4a7a"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="1080" y="100" width="380" height="300" rx="8" fill="#1f2650" stroke="${INK}" stroke-width="7"/><circle cx="1360" cy="190" r="45" fill="#fff6c2"/><circle cx="1340" cy="175" r="45" fill="#1f2650"/>
${[[1150, 170], [1220, 300], [1420, 330], [1180, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}
<path d="M1270 100 v300 M1080 250 h380" stroke="${INK}" stroke-width="6"/>
<rect x="150" y="120" width="160" height="210" fill="#e8b730" stroke="${INK}" stroke-width="5" transform="rotate(-4 230 220)"/><circle cx="230" cy="200" r="40" fill="#d83a3a" stroke="${INK}" stroke-width="4"/>
<rect y="680" width="${W}" height="${H - 680}" fill="#3a3358"/><path d="M0 680 H${W}" stroke="${INK}" stroke-width="6"/>
<rect x="360" y="520" width="700" height="190" rx="20" fill="#6c8fd4" stroke="${INK}" stroke-width="7"/><rect x="360" y="470" width="160" height="90" rx="30" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="330" y="400" width="40" height="330" rx="10" fill="#8a5a33" stroke="${INK}" stroke-width="6"/>`,
  kitchen: () => `
<rect width="${W}" height="${H}" fill="#fbe3b8"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="1100" y="110" width="340" height="260" rx="8" fill="#ffb36b" stroke="${INK}" stroke-width="7"/><path d="M1270 110 v260 M1100 240 h340" stroke="${INK}" stroke-width="6"/><circle cx="1180" cy="320" r="38" fill="#ff7a45" opacity=".8"/>
<path d="M780 0 v120" stroke="${INK}" stroke-width="5"/><path d="M700 200 q80 -100 160 0 z" fill="#e05a5a" stroke="${INK}" stroke-width="6"/><circle cx="780" cy="215" r="18" fill="#fff6c2"/>
<rect x="80" y="150" width="380" height="140" fill="#9ccfb0" stroke="${INK}" stroke-width="6"/><path d="M270 150 v140" stroke="${INK}" stroke-width="5"/>
<rect y="660" width="${W}" height="${H - 660}" fill="#b8865a"/><path d="M0 660 H${W}" stroke="${INK}" stroke-width="6"/>`,
  dark: () => `<rect width="${W}" height="${H}" fill="#2b2a45"/><rect width="${W}" height="${H}" fill="url(#dots)"/><rect y="680" width="${W}" height="${H - 680}" fill="#211f36"/><path d="M0 680 H${W}" stroke="${INK}" stroke-width="6"/>`,
  phone: () => `<rect width="${W}" height="${H}" fill="#ffd34d"/><rect width="${W}" height="${H}" fill="url(#dots)"/>`,
  school: () => `
<rect width="${W}" height="${H}" fill="#9fd6f5"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<circle cx="1360" cy="150" r="80" fill="#ffe14d" stroke="${INK}" stroke-width="6"/>
<rect x="300" y="250" width="1000" height="450" fill="#e8a25a" stroke="${INK}" stroke-width="8"/><path d="M260 260 L800 90 L1340 260 Z" fill="#c4553a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
<circle cx="800" cy="190" r="48" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M800 190 v-30 M800 190 h22" stroke="${INK}" stroke-width="5"/>
${[0, 1, 2, 3, 4].map((i) => [0, 1].map((j) => `<rect x="${360 + i * 190}" y="${300 + j * 170}" width="110" height="110" fill="#bfe3f5" stroke="${INK}" stroke-width="6"/>`).join('')).join('')}
<rect x="730" y="560" width="140" height="140" fill="#7a4a2a" stroke="${INK}" stroke-width="6"/>
<rect y="700" width="${W}" height="${H - 700}" fill="#7cc46a"/><path d="M0 700 H${W}" stroke="${INK}" stroke-width="6"/>`,
  campus: () => `
<rect width="${W}" height="${H}" fill="#c9b7f0"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="200" y="200" width="520" height="500" fill="#d9d2c4" stroke="${INK}" stroke-width="8"/><rect x="860" y="280" width="560" height="420" fill="#cdbfa8" stroke="${INK}" stroke-width="8"/>
${[0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => `<rect x="${240 + i * 120}" y="${240 + j * 140}" width="80" height="100" fill="#8fb8e0" stroke="${INK}" stroke-width="5"/>`).join('')).join('')}
${[0, 1, 2, 3].map((i) => [0, 1].map((j) => `<rect x="${900 + i * 130}" y="${320 + j * 160}" width="90" height="110" fill="#8fb8e0" stroke="${INK}" stroke-width="5"/>`).join('')).join('')}
<rect y="700" width="${W}" height="${H - 700}" fill="#8aa86a"/><path d="M0 700 H${W}" stroke="${INK}" stroke-width="6"/>`,
  work: () => `
<rect width="${W}" height="${H}" fill="#a9d8d0"/><rect width="${W}" height="${H}" fill="url(#dots)"/>
<rect x="520" y="80" width="560" height="620" fill="#5f7d95" stroke="${INK}" stroke-width="8"/>
${[0, 1, 2, 3].map((i) => [0, 1, 2, 3, 4].map((j) => `<rect x="${560 + i * 130}" y="${120 + j * 110}" width="90" height="70" fill="#d8f0ff" stroke="${INK}" stroke-width="5"/>`).join('')).join('')}
<rect x="160" y="360" width="300" height="340" fill="#7d93a8" stroke="${INK}" stroke-width="7"/><rect x="1140" y="300" width="320" height="400" fill="#8aa1b5" stroke="${INK}" stroke-width="7"/>
<rect y="700" width="${W}" height="${H - 700}" fill="#9aa5ad"/><path d="M0 700 H${W}" stroke="${INK}" stroke-width="6"/>`,
};

const tables = {
  canteen: (y = 700) => `<rect x="80" y="${y - 40}" width="880" height="40" rx="6" fill="#e3a65c" stroke="${INK}" stroke-width="6"/><rect x="140" y="${y}" width="30" height="${H - y}" fill="#a0764a" stroke="${INK}" stroke-width="5"/><rect x="870" y="${y}" width="30" height="${H - y}" fill="#a0764a" stroke="${INK}" stroke-width="5"/>`,
  kitchen: (y = 690) => `<rect x="380" y="${y - 40}" width="840" height="44" rx="6" fill="#d9a066" stroke="${INK}" stroke-width="6"/><rect x="440" y="${y}" width="30" height="${H - y}" fill="#a0764a" stroke="${INK}" stroke-width="5"/><rect x="1130" y="${y}" width="30" height="${H - y}" fill="#a0764a" stroke="${INK}" stroke-width="5"/>
<circle cx="640" cy="${y - 52}" r="40" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="960" cy="${y - 52}" r="40" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="785" y="${y - 110}" width="34" height="70" rx="8" fill="#9fdcff" stroke="${INK}" stroke-width="5"/>`,
  desk: (y = 690) => `<rect x="560" y="${y - 40}" width="520" height="40" rx="6" fill="#b07a4a" stroke="${INK}" stroke-width="6"/><rect x="590" y="${y}" width="460" height="${H - y}" fill="#8f5f36" stroke="${INK}" stroke-width="5"/><rect x="620" y="${y - 70}" width="110" height="30" fill="#fff" stroke="${INK}" stroke-width="4"/>`,
};

// phone close-up: chat look (no real text, the words live in the case file)
function phoneScreen(variant = 'chat') {
  const px = 520;
  const py = 30;
  const pw = 560;
  const ph = 840;
  let s = `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="60" fill="#1d1a2b" stroke="${INK}" stroke-width="8"/>
<rect x="${px + 26}" y="${py + 70}" width="${pw - 52}" height="${ph - 120}" rx="18" fill="#eef3fb"/>
<rect x="${px + 26}" y="${py + 70}" width="${pw - 52}" height="80" rx="18" fill="#3d7be0"/><circle cx="${px + 80}" cy="${py + 110}" r="24" fill="#fff"/><rect x="${px + 120}" y="${py + 96}" width="200" height="26" rx="10" fill="#fff" opacity=".85"/>
<rect x="${px + 230}" y="${py + 28}" width="100" height="16" rx="8" fill="#333"/>`;
  const msg = (y, left, w, color = '#fff', h = 54) =>
    `<rect x="${left ? px + 50 : px + pw - 50 - w}" y="${y}" width="${w}" height="${h}" rx="22" fill="${color}" stroke="${INK}" stroke-width="3"/><rect x="${left ? px + 70 : px + pw - 30 - w}" y="${y + 20}" width="${w - 50}" height="12" rx="6" fill="#b8c2d4"/>`;
  const emoji = (x, y, r = 26) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd34d" stroke="${INK}" stroke-width="3"/><path d="M${x - r * 0.5} ${y - r * 0.2} q${r * 0.2} -${r * 0.3} ${r * 0.4} 0 M${x + r * 0.1} ${y - r * 0.2} q${r * 0.2} -${r * 0.3} ${r * 0.4} 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M${x - r * 0.55} ${y + r * 0.1} h${r * 1.1} q-${r * 0.1} ${r * 0.6} -${r * 0.55} ${r * 0.6} q-${r * 0.45} 0 -${r * 0.55} -${r * 0.6}z" fill="#7a1f2b"/>`;
  if (variant === 'dm') {
    s += msg(py + 220, false, 380, '#cfe0ff', 80) + msg(py + 330, false, 300, '#cfe0ff') + msg(py + 430, true, 220) + emoji(px + 330, py + 456);
    s += `<rect x="${px + 50}" y="${py + 520}" width="160" height="40" rx="20" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  } else {
    // meme picture of a stick-figure kid with doodles
    s += `<rect x="${px + 50}" y="${py + 180}" width="330" height="250" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/>
<circle cx="${px + 215}" cy="${py + 280}" r="55" fill="#f4c9a3" stroke="${INK}" stroke-width="4"/><path d="M${px + 160} ${py + 260} q55 -60 110 0" fill="#8a5a33" stroke="${INK}" stroke-width="4"/>
<path d="M${px + 175} ${py + 230} l-25 -40 l30 25 M${px + 255} ${py + 230} l25 -40 l-30 25" stroke="#e03030" stroke-width="7" fill="none"/>
<rect x="${px + 70}" y="${py + 370}" width="290" height="38" rx="6" fill="#e03030"/>`;
    s += msg(py + 450, true, 240) + emoji(px + 330, py + 478);
    s += msg(py + 530, true, 300) + emoji(px + 400, py + 558) + emoji(px + 456, py + 558);
    if (variant === 'flood') {
      s += msg(py + 610, false, 330, '#cfe0ff') + msg(py + 680, true, 200) + emoji(px + 290, py + 707) + emoji(px + 345, py + 707) + emoji(px + 400, py + 707);
      s += fx.burst(px + pw + 40, py + 640, 90, '#ff6b6b');
    } else {
      s += msg(py + 610, true, 180) + emoji(px + 270, py + 637) + emoji(px + 325, py + 637);
    }
  }
  return s;
}

// ---------------------------------------------------------------- output
function svg(bg, content, tint = '#1d1a2b', { label = true, w = W, h = H } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
${defs(tint)}
${BG[bg] ? BG[bg]() : ''}
${content}
<rect width="${w}" height="${h}" fill="#c48a45" opacity=".16" style="mix-blend-mode:multiply"/>
<rect width="${w}" height="${h}" fill="url(#vig)"/>
${label ? `<g><rect x="${w - 270}" y="${h - 52}" width="250" height="34" rx="17" fill="#fff" opacity=".8"/><text x="${w - 145}" y="${h - 28}" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#555">ВРЕМЕННЫЙ РИСУНОК</text></g>` : ''}
</svg>
`;
}

function portrait(name, bgColor, mood = 'smile') {
  const content = `<rect width="800" height="800" fill="${bgColor}"/><rect width="800" height="800" fill="url(#dots)"/>` +
    fx.burst(400, 330, 300, '#ffffff55') +
    figure(name, { x: 400, y: CAST[name].adult ? 1180 : 1080, s: 1.9, mood, dir: 1, bag: false });
  return svg(null, content, '#1d1a2b', { label: false, w: 800, h: 800 });
}

const files = {};
const S = 'universes/school/images/';

// portraits & covers
files[S + 'portrait-dima.svg'] = portrait('dima', '#8fc4ff');
files[S + 'portrait-olya.svg'] = portrait('olya', '#a8e6be');
files[S + 'portrait-pasha.svg'] = portrait('pasha', '#ffb0a8', 'smirk');
files[S + 'portrait-teacher.svg'] = portrait('teacher', '#d6c0f0');
files[S + 'portrait-mom.svg'] = portrait('mom', '#ffe08a');
files['universes/school/cover.svg'] = svg('school', figure('dima', { x: 520, y: 840, s: 0.8, mood: 'smile', armR: 'wave' }) + figure('olya', { x: 1080, y: 840, s: 0.8, dir: -1, mood: 'smile' }), '#1d1a2b', { label: false });
files['universes/high-school/cover.svg'] = svg('campus', '', '#1d1a2b', { label: false });
files['universes/workplace/cover.svg'] = svg('work', '', '#1d1a2b', { label: false });

// ---- case 1: name-calling in the corridor
// (the first corridor frame is the person's real Gemini picture: c1-corridor.jpg)
files[S + 'c1-gang.svg'] = svg('corridor',
  figure('olya', { x: 300, y: 700, s: 0.7, dir: 1, opacity: 0.85 }) +
  figure('kostya', { x: 1000, y: 820, dir: -1, mood: 'smirk', armL: 'hip', armR: 'hip' }) +
  figure('pasha', { x: 1220, y: 830, dir: -1, mood: 'smirk', armL: 'hip', armR: 'down' }) +
  figure('artyom', { x: 1430, y: 820, dir: -1, mood: 'smirk' }));
files[S + 'c1-taunt.svg'] = svg('corridor',
  figure('kostya', { x: 1050, y: 830, dir: -1, mood: 'laugh', armL: 'up' }) +
  figure('artyom', { x: 1470, y: 830, dir: -1, mood: 'laugh' }) +
  figure('pasha', { x: 1260, y: 840, dir: -1, mood: 'laugh', armL: 'point' }) +
  figure('dima', { x: 420, y: 840, mood: 'sad', armL: 'down', armR: 'down' }));
files[S + 'c1-key.svg'] = svg('corridor',
  crowd([120, 280, 1380, 1520], 720) +
  figure('olya', { x: 220, y: 860, mood: 'worried', s: 0.9 }) +
  figure('pasha', { x: 1150, y: 860, dir: -1, mood: 'smirk', armL: 'point', s: 1.05 }) +
  figure('dima', { x: 650, y: 870, mood: 'worried', s: 1.05 }) + fx.question(560, 260));
files[S + 'c1-out-insult-1.svg'] = svg('corridor',
  fx.burst(820, 330, 200, '#ff8a5c') +
  figure('dima', { x: 520, y: 850, mood: 'angry', armR: 'point' }) +
  figure('pasha', { x: 1130, y: 850, dir: -1, mood: 'laugh', armL: 'hip', armR: 'hip' }) +
  figure('kostya', { x: 1380, y: 840, dir: -1, mood: 'laugh', armL: 'up' }));
files[S + 'c1-out-insult-2.svg'] = svg('corridor',
  figure('kostya', { x: 380, y: 850, mood: 'smirk', armR: 'hip' }) +
  figure('artyom', { x: 1180, y: 850, dir: -1, mood: 'smirk' }) +
  figure('pasha', { x: 960, y: 860, dir: -1, mood: 'smirk', armL: 'shoulder' }) +
  figure('dima', { x: 660, y: 860, mood: 'sad', s: 0.95 }));
files[S + 'c1-out-calm-1.svg'] = svg('corridor',
  figure('dima', { x: 560, y: 860, mood: 'calm', s: 1.05 }) +
  figure('pasha', { x: 1100, y: 850, dir: -1, mood: 'bored', armL: 'down', armR: 'hip' }) +
  figure('kostya', { x: 1350, y: 840, dir: -1, mood: 'bored' }));
files[S + 'c1-out-calm-2.svg'] = svg('office',
  tables.desk() +
  figure('teacher', { x: 1000, y: 860, dir: -1, mood: 'calm', armL: 'hold' }) +
  figure('dima', { x: 560, y: 860, mood: 'calm' }));
files[S + 'c1-out-laugh-1.svg'] = svg('corridor',
  crowd([140, 1400, 1540], 720) +
  figure('pasha', { x: 1100, y: 850, dir: -1, mood: 'laugh', armL: 'point' }) +
  figure('kostya', { x: 1320, y: 840, dir: -1, mood: 'laugh', armL: 'up' }) +
  figure('dima', { x: 600, y: 850, mood: 'fake', armL: 'hip' }));
files[S + 'c1-out-laugh-2.svg'] = svg('dark', figure('dima', { x: 800, y: 840, mood: 'cry', s: 1 }));

// ---- case 2: the group chat
files[S + 'c2-bedroom.svg'] = svg('bedroom', figure('dima', { x: 760, y: 820, mood: 'neutral', armR: 'phone', armL: 'phone', bag: false, sitting: true }));
files[S + 'c2-chat.svg'] = svg('phone', phoneScreen('chat'));
files[S + 'c2-key.svg'] = svg('bedroom', figure('dima', { x: 760, y: 820, mood: 'cry', armR: 'phone', armL: 'phone', bag: false, sitting: true }) + fx.question(900, 220));
files[S + 'c2-out-reply-1.svg'] = svg('phone', phoneScreen('flood'));
files[S + 'c2-out-reply-2.svg'] = svg('bedroom', figure('dima', { x: 760, y: 820, mood: 'angry', armR: 'phone', armL: 'phone', bag: false, sitting: true }) + fx.burst(1180, 520, 110, '#ff6b6b'));
files[S + 'c2-out-screens-1.svg'] = svg('bedroom',
  figure('mom', { x: 1000, y: 840, dir: -1, mood: 'worried', armL: 'shoulder', sitting: true }) +
  figure('dima', { x: 700, y: 820, mood: 'sad', armR: 'phone', armL: 'phone', bag: false, sitting: true }));
files[S + 'c2-out-screens-2.svg'] = svg('office',
  tables.desk() +
  figure('teacher', { x: 1180, y: 860, dir: -1, mood: 'calm', armL: 'hold' }) +
  figure('mom', { x: 470, y: 860, mood: 'calm' }) +
  figure('dima', { x: 760, y: 860, mood: 'calm', bag: false }));
files[S + 'c2-out-delete-1.svg'] = svg('dark', figure('dima', { x: 800, y: 820, mood: 'sad', bag: false, sitting: true, armL: 'cross', armR: 'cross' }) + fx.zzz(900, 250));
files[S + 'c2-out-beg-1.svg'] = svg('phone', phoneScreen('dm'));
files[S + 'c2-out-beg-2.svg'] = svg('corridor',
  figure('pasha', { x: 1000, y: 850, dir: -1, mood: 'laugh', armR: 'phone', armL: 'phone' }) +
  figure('artyom', { x: 1240, y: 840, dir: -1, mood: 'laugh' }) +
  figure('dima', { x: 520, y: 850, mood: 'sad' }));

// ---- case 3: the backpack in the canteen
files[S + 'c3-lunch.svg'] = svg('canteen',
  tables.canteen() + fx.tray(520, 650) +
  figure('dima', { x: 520, y: 900, mood: 'neutral', sitting: true, bag: false }) +
  fx.backpack(300, 790, 0) +
  figure('kostya', { x: 1200, y: 860, dir: -1, mood: 'smirk', walk: true }) +
  figure('pasha', { x: 1420, y: 860, dir: -1, mood: 'smirk' }));
files[S + 'c3-toss.svg'] = svg('canteen',
  fx.speed(560, 200, 260) + fx.backpack(860, 220, 35) +
  figure('kostya', { x: 380, y: 860, mood: 'laugh', armL: 'up', armR: 'up' }) +
  figure('pasha', { x: 1320, y: 860, dir: -1, mood: 'laugh', armL: 'up', armR: 'up' }) +
  figure('dima', { x: 860, y: 870, mood: 'worried', armR: 'reach', armL: 'reach', bag: false }));
files[S + 'c3-key.svg'] = svg('canteen',
  fx.backpack(700, 170, -25) +
  figure('teacher', { x: 1460, y: 760, dir: -1, s: 0.75, mood: 'neutral' }) +
  figure('kostya', { x: 300, y: 860, mood: 'laugh', armL: 'up', armR: 'up' }) +
  figure('pasha', { x: 1100, y: 860, dir: -1, mood: 'laugh', armL: 'up' }) +
  figure('dima', { x: 700, y: 870, mood: 'worried', bag: false }) + fx.question(560, 420));
files[S + 'c3-out-grab-1.svg'] = svg('canteen',
  fx.burst(840, 420, 220, '#ff8a5c') + fx.tray(1250, 640, 35) +
  figure('pasha', { x: 1020, y: 860, dir: -1, mood: 'angry', armL: 'point', armR: 'point' }) +
  figure('dima', { x: 660, y: 870, mood: 'angry', armR: 'reach', armL: 'reach', bag: false }));
files[S + 'c3-out-grab-2.svg'] = svg('canteen',
  figure('teacher', { x: 1050, y: 870, dir: -1, mood: 'angry', armL: 'point', armR: 'hip' }) +
  figure('pasha', { x: 1360, y: 850, dir: -1, mood: 'smirk', s: 0.9 }) +
  figure('dima', { x: 540, y: 860, mood: 'sad', bag: false }));
files[S + 'c3-out-adult-1.svg'] = svg('canteen',
  figure('teacher', { x: 1000, y: 870, dir: -1, mood: 'calm', armL: 'hold' }) +
  figure('dima', { x: 620, y: 860, mood: 'worried', armR: 'point', bag: false }));
files[S + 'c3-out-adult-2.svg'] = svg('canteen',
  figure('teacher', { x: 1300, y: 880, dir: -1, mood: 'calm', armL: 'hip', armR: 'hip' }) +
  figure('kostya', { x: 900, y: 860, dir: -1, mood: 'bored', armL: 'hold', backpack: '#f0a020' }) +
  figure('dima', { x: 520, y: 860, mood: 'calm', bag: false, armR: 'reach' }));

// ---- case 4: talking at home
files[S + 'c4-dinner.svg'] = svg('kitchen',
  figure('mom', { x: 1060, y: 900, dir: -1, mood: 'smile', sitting: true }) +
  figure('dima', { x: 540, y: 900, mood: 'neutral', sitting: true, bag: false }) + tables.kitchen());
files[S + 'c4-key.svg'] = svg('kitchen',
  figure('mom', { x: 1060, y: 900, dir: -1, mood: 'calm', sitting: true }) +
  figure('dima', { x: 540, y: 900, mood: 'sad', sitting: true, bag: false }) + tables.kitchen() + fx.question(420, 250));
files[S + 'c4-out-fine-1.svg'] = svg('bedroom', figure('dima', { x: 760, y: 820, mood: 'sad', bag: false, sitting: true, armL: 'cross', armR: 'cross' }) + fx.zzz(880, 250));
files[S + 'c4-out-fine-2.svg'] = svg('corridor',
  figure('pasha', { x: 1150, y: 850, dir: -1, mood: 'smirk', armL: 'point' }) +
  figure('kostya', { x: 1380, y: 840, dir: -1, mood: 'laugh' }) +
  figure('dima', { x: 520, y: 850, mood: 'cry' }));
files[S + 'c4-out-tell-1.svg'] = svg('kitchen',
  figure('mom', { x: 900, y: 900, dir: -1, mood: 'worried', armL: 'hold', armR: 'hold', sitting: true }) +
  figure('dima', { x: 640, y: 900, mood: 'sad', sitting: true, bag: false }) + fx.heart(800, 260, 1.6) + tables.kitchen());
files[S + 'c4-out-tell-2.svg'] = svg('office',
  tables.desk() +
  figure('teacher', { x: 1180, y: 860, dir: -1, mood: 'calm', armL: 'hold' }) +
  figure('mom', { x: 470, y: 860, mood: 'calm', armR: 'shoulder' }) +
  figure('dima', { x: 760, y: 860, mood: 'smile', bag: false }));
files[S + 'c4-out-secret-1.svg'] = svg('kitchen',
  figure('mom', { x: 1060, y: 900, dir: -1, mood: 'worried', sitting: true }) +
  figure('dima', { x: 540, y: 900, mood: 'worried', sitting: true, bag: false, armL: 'cross', armR: 'cross' }) + tables.kitchen());
files[S + 'c4-out-secret-2.svg'] = svg('dark',
  figure('mom', { x: 1000, y: 860, dir: -1, mood: 'worried', armR: 'phone', armL: 'phone' }) + fx.question(1100, 300));

let n = 0;
for (const [rel, text] of Object.entries(files)) {
  const out = join(root, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
  n++;
}
console.log(`Wrote ${n} placeholder pictures into public/content`);
