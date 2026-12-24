// Drawing of one comic frame (picture + caption + bubbles).
// Shared by the player (index.html) and the case builder (editor.html),
// so the builder shows bubbles exactly as readers will see them.
import { tx, escapeHtml } from './content.js';

export function bubbleHtml(b, k, chars, attrs = '') {
  const type = b.type || 'speech';
  const c = b.who ? chars[b.who] : null;
  const SIZES = { s: 0.8, l: 1.3, xl: 1.65 };
  const style = `--x:${b.x ?? 50};--y:${b.y ?? 20};--k:${k};${c?.color ? `--c:${c.color};` : ''}${b.width ? `--w:${b.width}%;` : ''}${SIZES[b.size] ? `--fs:${SIZES[b.size]};` : ''}`;
  const look = `${b.bold ? ' is-bold' : ''}${b.italic ? ' is-italic' : ''}${b.ink ? ' is-ink' : ''}`;
  if (type === 'sfx') {
    return `<div class="bubble bubble--sfx${look}" ${attrs} style="${style}"><div class="bubble__in">${tx(b.text)}</div></div>`;
  }
  const who = c && b.showName !== false ? `<span class="bubble__who">${tx(c.name)}</span>` : '';
  return `<div class="bubble bubble--${type} tail-${b.tail || 'down'}${look}" ${attrs} style="${style}">
      <div class="bubble__in">${who}<p>${tx(b.text)}</p></div>
    </div>`;
}

/**
 * opts: { chars, src, tag, edit }
 *  - src: picture address (already resolved)
 *  - tag: small red label in the corner ("Key moment")
 *  - edit: add data-bi="<index>" to every bubble (used by the builder)
 */
export function frameHtml(f, { chars, src, tag, edit = false, camera = false }) {
  const bubbles = (f.bubbles || []).map((b, k) => bubbleHtml(b, k + (f.caption ? 1 : 0), chars, edit ? `data-bi="${k}"` : '')).join('');
  const caption = f.caption ? `<figcaption class="caption caption--${f.captionPos || 'top'}" style="--k:0">${tx(f.caption)}</figcaption>` : '';
  const img = `<img src="${escapeHtml(src)}" alt="${tx(f.alt)}" draggable="false"/>`;
  // camera: picture and bubbles sit in one layer that can zoom toward the speaker;
  // the narration caption and the tag stay put.
  return `<figure class="frame${camera ? ' frame--cam' : ''}">
      ${camera ? `<div class="cam">${img}${bubbles}</div>${caption}` : `${img}${caption}${bubbles}`}
      ${tag ? `<span class="frame__tag">${escapeHtml(tag)}</span>` : ''}
    </figure>`;
}

/**
 * Camera for one zoom shot. A shot is a rectangle on the picture with the
 * picture's own shape: { x, y, w } = left, top and width in % (its height in %
 * is the same as w). Returns a CSS transform for the .cam layer; null = whole picture.
 */
export function cameraTransform(shot) {
  if (!shot) return 'translate(0%, 0%) scale(1)';
  const w = Math.min(100, Math.max(15, shot.w ?? 60));
  const z = 100 / w;
  const clamp = (v) => Math.min(0, Math.max(100 - 100 * z, v));
  return `translate(${clamp(-(shot.x ?? 0) * z)}%, ${clamp(-(shot.y ?? 0) * z)}%) scale(${z})`;
}

/** Keeps every bubble inside its picture (nudges it if it would stick out). */
export function fitBubbles(root, only = null) {
  root.querySelectorAll('.frame').forEach((fr) => {
    if (only && !fr.contains(only)) return;
    const W = fr.clientWidth;
    const H = fr.clientHeight;
    const pad = Math.max(4, W * 0.012);
    (only ? [only] : fr.querySelectorAll('.bubble')).forEach((el) => {
      const x = parseFloat(el.style.getPropertyValue('--x')) / 100;
      const y = parseFloat(el.style.getPropertyValue('--y')) / 100;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const left = x * W - w / 2;
      const top = y * H - h / 2;
      const cl = Math.min(Math.max(left, pad), Math.max(pad, W - w - pad));
      const ct = Math.min(Math.max(top, pad + (el.querySelector('.bubble__who') ? h * 0.1 : 0)), Math.max(pad, H - h - pad));
      el.style.setProperty('--dx', `${cl - left}px`);
      el.style.setProperty('--dy', `${ct - top}px`);
    });
  });
}
