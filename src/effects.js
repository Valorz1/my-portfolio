// Decorative motion that writes straight to the DOM, so scrolling never re-renders React.
// Elements opt in with data attributes: data-reveal, data-scramble, data-count, data-magnetic, data-tilt.
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => window.matchMedia('(pointer: fine)').matches;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const GLYPHS = '!<>_/\\[]{}=+*^?#$%&01';
const BLOCKS = '█▓▒░╔╗╚╝═║';
const pick = (glyphs) => glyphs[(Math.random() * glyphs.length) | 0];

// Calls draw(0..1) every frame for dur milliseconds
function animate(dur, draw) {
  const start = performance.now();
  requestAnimationFrame(function frame(now) {
    const p = clamp((now - start) / dur, 0, 1);
    draw(p);
    if (p < 1) requestAnimationFrame(frame);
  });
}

function scramble(el, dur, glyphs = GLYPHS) {
  const text = el.textContent;
  el._busy = true;
  animate(dur, (p) => {
    const reveal = Math.floor(p * text.length);
    el.textContent = p === 1 ? text : [...text].map((ch, i) => (i < reveal || ch === ' ' || ch === '\n' ? ch : pick(glyphs))).join('');
    if (p === 1) el._busy = false;
  });
}

function glitch(el, glyphs = GLYPHS) {
  if (el._busy) return;
  const text = el.textContent;
  el._busy = true;
  animate(450, (p) => {
    el.textContent = p === 1 ? text : [...text].map((ch) => (ch !== ' ' && ch !== '\n' && Math.random() < 0.4 * (1 - p) ? pick(glyphs) : ch)).join('');
    if (p === 1) el._busy = false;
  });
}

function countUp(el) {
  const { count, prefix = '', suffix = '' } = el.dataset;
  animate(1400, (p) => { el.textContent = prefix + Math.round(count * (1 - (1 - p) ** 4)).toLocaleString('en-GB') + suffix; });
}

export function startEffects() {
  const reduce = reducedMotion(), fine = finePointer();
  const events = new AbortController();
  const passive = { passive: true, signal: events.signal };
  const observers = [];
  const observe = (els, onChange, options) => {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => onChange(entry, io)), options);
    els.forEach((el) => io.observe(el));
    observers.push(io);
  };

  /* Scroll reveals (once), with scrambled eyebrows and count up */
  observe($$('[data-reveal]'), ({ isIntersecting, target }, io) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    target.classList.add('is-in');
    if (reduce) return;
    $$('[data-scramble]', target).forEach((el) => scramble(el, 800));
    $$('[data-count]', target).forEach(countUp);
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  /* Marquee tapes, which speed up with scroll velocity */
  let boost = 0, lastY = window.scrollY, tapeRaf = 0;
  if (!reduce) {
    const tracks = $$('[data-marquee]').map((el) => ({ el, dir: +el.dataset.marquee, pos: 0 }));
    let visible = false, last = 0;
    const loop = (now) => {
      tapeRaf = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      boost *= 0.92;
      tracks.forEach((t) => {
        const half = t.el.scrollWidth / 2;
        t.pos += t.dir * (45 + boost) * dt;
        t.el.style.transform = `translate3d(${-(((t.pos % half) + half) % half)}px,0,0)`;
      });
      tapeRaf = requestAnimationFrame(loop);
    };
    const start = () => { if (visible && !document.hidden && !tapeRaf) { last = 0; tapeRaf = requestAnimationFrame(loop); } };
    observe([tracks[0].el.closest('section')], ({ isIntersecting }) => { visible = isIntersecting; start(); });
    document.addEventListener('visibilitychange', start, passive);
  }

  /* One throttled handler for everything scroll driven */
  const progress = $('#progress'), toTop = $('#to-top'), words = $$('.word');
  const timeline = $('#timeline'), timelineFill = $('#timeline-fill'), dots = $$('.tl-dot');
  if (reduce) words.forEach((word) => word.classList.add('on'));
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY, vh = window.innerHeight, max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    boost = Math.min(500, boost + Math.abs(y - lastY) * 3);
    lastY = y;

    const showTop = y > vh * 0.9;
    toTop.classList.toggle('show', showTop);
    toTop.tabIndex = showTop ? 0 : -1;

    if (!reduce) words.forEach((word) => word.classList.toggle('on', word.getBoundingClientRect().top < vh * 0.7));

    const r = timeline.getBoundingClientRect(), line = vh * 0.6;
    timelineFill.style.transform = `scaleY(${clamp((line - r.top) / r.height, 0, 1)})`;
    dots.forEach((dot) => dot.classList.toggle('lit', dot.getBoundingClientRect().top < line));
  }
  const requestTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  window.addEventListener('scroll', requestTick, passive);
  window.addEventListener('resize', requestTick, passive);
  requestTick();

  /* Magnetic buttons and tilting cards (fine pointers only) */
  if (fine && !reduce) {
    const follow = (el, transform) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = transform(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2, r);
      }, passive);
      el.addEventListener('pointerleave', () => { el.style.transform = ''; }, passive);
    };
    $$('[data-magnetic]').forEach((el) => follow(el, (x, y) => `translate(${(x * 0.25).toFixed(1)}px,${(y * 0.35).toFixed(1)}px)`));
    $$('[data-tilt]').forEach((card) => {
      const art = $('.ascii', card);
      if (art) card.addEventListener('pointerenter', () => glitch(art), passive);
      follow(card, (x, y, r) => `perspective(900px) rotateX(${(-y / r.height * 6).toFixed(2)}deg) rotateY(${(x / r.width * 6).toFixed(2)}deg) translateY(-4px)`);
    });
  }

  /* Footer banner: fit to width, scramble in, glitch on hover */
  const banner = $('#banner'), bannerWrap = $('#banner-wrap');
  function fitBanner() {
    banner.style.transform = '';
    const s = Math.min(3, bannerWrap.clientWidth / banner.scrollWidth);
    banner.style.transform = `scale(${s})`;
    bannerWrap.style.height = Math.ceil(banner.offsetHeight * s) + 'px';
  }
  fitBanner();
  document.fonts?.ready.then(fitBanner);
  window.addEventListener('resize', () => requestAnimationFrame(fitBanner), passive);
  if (!reduce) {
    observe([bannerWrap], ({ isIntersecting }, io) => {
      if (isIntersecting) { io.disconnect(); scramble(banner, 1200, BLOCKS); }
    }, { threshold: 0.4 });
    if (fine) bannerWrap.addEventListener('pointerenter', () => glitch(banner, BLOCKS), passive);
  }

  /* Ambient glitch on the contact envelope */
  const envelope = $('[data-ambient]');
  const ambient = reduce ? 0 : setInterval(() => { if (!document.hidden) glitch(envelope); }, 3800);

  return () => {
    events.abort();
    observers.forEach((io) => io.disconnect());
    cancelAnimationFrame(tapeRaf);
    clearInterval(ambient);
  };
}
