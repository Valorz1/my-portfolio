import { useEffect, useRef } from 'react';
import { clamp, finePointer, reducedMotion } from '../effects.js';

const RAMP = ' .:-=+*#%@';
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Hero ASCII field: canvas, about 30fps, pauses off screen
function startField(canvas) {
  const ctx = canvas.getContext('2d');
  const reduce = reducedMotion(), fine = finePointer();
  const events = new AbortController();
  const passive = { passive: true, signal: events.signal };
  const ptr = { x: 0, y: 0, t: -1e9 };
  let W = 0, H = 0, cw = 12, ch = 18, cols = 0, rows = 0, colors = {};
  let visible = true, last = 0, raf = 0, resizeRaf = 0;

  function recolor(dark) {
    colors = dark
      ? { base: '#C4C4C4', baseA: 0.22, wine: '#761F21', wineA: 1, ruby: '#D91B24' }
      : { base: '#9A9A9A', baseA: 0.35, wine: '#761F21', wineA: 0.55, ruby: '#D91B24' };
    if (reduce) draw(0);
  }
  function size() {
    const r = canvas.parentElement.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cw = W < 640 ? 14 : 12; ch = W < 640 ? 20 : 18;
    cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);
    ctx.font = '500 12px "Geist Mono", ui-monospace, monospace';
    ctx.textBaseline = 'top';
    if (reduce) draw(0);
  }
  function flush(list, color, alpha) {
    ctx.fillStyle = color; ctx.globalAlpha = alpha;
    for (let k = 0; k < list.length; k += 3) ctx.fillText(list[k], list[k + 1], list[k + 2]);
  }
  function draw(ms) {
    const t = ms / 1000, wide = W >= 1024;
    ctx.clearRect(0, 0, W, H);
    let gx, gy;
    if (fine && performance.now() - ptr.t < 2500) { gx = ptr.x; gy = ptr.y; }
    else {
      gx = W * (wide ? 0.72 : 0.5) + Math.sin(t * 0.45) * W * (wide ? 0.18 : 0.35);
      gy = H * 0.5 + Math.sin(t * 0.7) * H * 0.32;
    }
    const radius = wide ? 220 : 160, glowMax = wide ? 0.95 : 0.55;
    const base = [], wine = [], ruby = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw, y = r * ch;
        const v = (Math.sin(c * 0.13 + t * 0.8) + Math.sin(r * 0.21 - t * 0.6) + Math.sin((c + r) * 0.07 + t * 0.4) + 3) / 6;
        const fade = wide ? 0.06 + 0.94 * smooth(0.42, 0.9, x / W) : 0.3;
        const g = Math.max(0, 1 - Math.hypot(x - gx, y - gy) / radius);
        const i = v * v * fade + g * g * glowMax;
        if (i < 0.07) continue;
        const glyph = RAMP[Math.min(9, (i * 10) | 0)];
        if (glyph === ' ') continue;
        (g > 0.32 ? ruby : (v > 0.72 && fade > 0.5 ? wine : base)).push(glyph, x, y);
      }
    }
    flush(base, colors.base, colors.baseA);
    flush(wine, colors.wine, colors.wineA);
    flush(ruby, colors.ruby, 0.9);
    ctx.globalAlpha = 1;
  }
  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - last > 33) { last = now; draw(now); }
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!reduce && !raf && !events.signal.aborted) raf = requestAnimationFrame(loop); }

  recolor(document.documentElement.classList.contains('dark'));
  size();
  document.fonts?.ready.then(size);
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeRaf); resizeRaf = requestAnimationFrame(size); }, passive);
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = canvas.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.t = performance.now();
  }, passive);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); }, passive);
  const observer = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; if (visible) start(); });
  observer.observe(canvas);
  start();

  return {
    recolor,
    stop() { events.abort(); observer.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(resizeRaf); },
  };
}

export default function Field({ dark }) {
  const canvas = useRef(null), field = useRef(null);
  useEffect(() => {
    field.current = startField(canvas.current);
    return () => field.current.stop();
  }, []);
  useEffect(() => { field.current.recolor(dark); }, [dark]);
  return <canvas ref={canvas} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
