import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createCamera } from './camera.js';
import { setupProcess } from './process.js';
import { setupNavigation } from './navigation.js';
import { PHOTOS } from './photos.js';
gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = f => `img/s/${f}.webp`, large = f => `img/l/${f}.webp`;
const clamp = gsap.utils.clamp, mob = () => innerWidth <= 820;
const SETTLE = still ? 0 : innerWidth < 560 ? 8 : mob() ? 12 : 14; // how many wall photos fly out of the lens
let io = null, watching = false, landed = false, lenis = null;
if (!still) root.classList.add('motion');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------- The wall ---------- */
const grid = $('.grid'), chips = $('.chips'), search = $('.search input'), empty = $('.empty');
const pins = PHOTOS.map((p, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pin'; b.style.setProperty('--k', p.k);
  b.innerHTML = `<span class="pin-in"><img src="${small(p.f)}" alt="${p.c}: ${p.t}" loading="lazy" decoding="async"><span class="pin-cap" aria-hidden="true">${p.t}</span></span>`;
  b.onclick = () => openPin(i); grid.append(b);
  return { ...p, i, el: b, inner: b.firstChild, seen: false };
});
let shown = pins, cat = 'All';
function layout(animate) {
  const W = grid.clientWidth, gap = mob() ? 10 : 18, n = W < 560 ? 2 : W < 900 ? 3 : W < 1240 ? 4 : 5, cw = (W - gap * (n - 1)) / n, hs = Array(n).fill(0);
  shown.forEach(p => {
    const c = hs.indexOf(Math.min(...hs)), x = c * (cw + gap), y = hs[c], h = cw * p.r; hs[c] += h + gap;
    Object.assign(p, { x, y, w: cw, h });
    gsap.to(p.el, { x, y, width: cw, height: h, autoAlpha: 1, scale: 1, duration: animate ? .75 : 0, ease: 'power3.inOut', overwrite: true });
  });
  grid.style.height = Math.max(0, ...hs) + 'px'; empty.hidden = shown.length > 0;
}
function reveal(p) { if (p.seen || p.i < SETTLE) return; p.seen = true; gsap.to(p.inner, { y: 0, opacity: 1, duration: .9, ease: 'power3.out' }); }
function filter() {
  const q = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const next = pins.filter(p => (cat === 'All' || p.c === cat) && q.every(w => (p.t + ' ' + p.c).toLowerCase().includes(w)));
  pins.filter(p => !next.includes(p)).forEach(p => gsap.to(p.el, { autoAlpha: 0, scale: .85, duration: still ? 0 : .3, overwrite: true }));
  next.forEach(reveal); shown = next; landed = true; layout(!still);
  setTimeout(() => ScrollTrigger.refresh(), 50);
}
['All', ...new Set(PHOTOS.map(p => p.c))].forEach(c => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.setAttribute('aria-pressed', c === 'All');
  b.onclick = () => { cat = c; $$('button', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); filter(); }; chips.append(b);
});
search.oninput = filter;
$('button', empty).onclick = () => { search.value = ''; chips.firstChild.click(); };
layout();
if (!still) {
  gsap.set(pins.slice(SETTLE).map(p => p.inner), { y: mob() ? 0 : 70, opacity: 0 });
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(pins.find(p => p.el === e.target)); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
}

/* ---------- Pin view ---------- */
const box = $('.pinbox'), card = $('.pinbox-card'), big = $('.pinbox-img img'), frame = $('.pinbox-img'); let cur = 0;
function fill(i) {
  cur = i; const p = PHOTOS[i]; frame.style.setProperty('--a', 1 / p.r); frame.style.setProperty('--k', p.k);
  big.src = small(p.f); big.alt = `${p.c}: ${p.t}`; const hi = new Image(); hi.onload = () => { if (cur === i) big.src = hi.src; }; hi.src = large(p.f);
  $('#pin-t').textContent = p.t; $('.pinbox-c').textContent = p.c;
  $('.ask').href = 'https://wa.me/917032857077?text=' + encodeURIComponent(`Hello Shashiclicks, I'd like a ${p.c.toLowerCase()} shoot like "${p.t}".`);
  const more = $('.more'); more.textContent = '';
  const same = pins.filter(x => x.c === p.c && x.i !== i), k = same.findIndex(x => x.i > i), o = k < 0 ? 0 : k;
  [...same.slice(o), ...same.slice(0, o)].slice(0, 6).forEach(x => { const b = document.createElement('button'); b.type = 'button'; b.style.aspectRatio = 1 / x.r; b.innerHTML = `<img src="${small(x.f)}" alt="${x.t}">`; b.onclick = () => swap(x.i); more.append(b); });
  box.scrollTop = 0; $('.pinbox-side').scrollTop = 0;
}
function openPin(i) {
  fill(i); box.showModal(); lenis?.stop(); document.body.style.overflow = 'hidden';
  if (still) return;
  const a = pins[i].el.getBoundingClientRect(), b = frame.getBoundingClientRect();
  gsap.fromTo(card, { x: a.left + a.width / 2 - b.left - b.width / 2, y: a.top + a.height / 2 - b.top - b.height / 2, scale: a.width / b.width, transformOrigin: `${b.width / 2}px ${b.height / 2}px` }, { x: 0, y: 0, scale: 1, duration: .6, ease: 'expo.out', clearProps: 'all' });
  gsap.from('.pinbox-side > *', { opacity: 0, duration: .5, stagger: .05, delay: .15, ease: 'power2.out', clearProps: 'all' });
}
const swap = i => { still ? fill(i) : gsap.timeline().to(card, { opacity: 0, duration: .15, onComplete: fill, onCompleteParams: [i] }).to(card, { opacity: 1, duration: .35, ease: 'power2.out', clearProps: 'all' }); };
const step = d => { const L = shown.some(p => p.i === cur) ? shown : pins, k = L.findIndex(p => p.i === cur); swap(L[(k + d + L.length) % L.length].i); };
$('.prev').onclick = () => step(-1); $('.next').onclick = () => step(1); $('.close').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
box.onclose = () => { document.body.style.overflow = ''; lenis?.start(); };

/* ---------- Smooth scroll ---------- */
if (!still) { lenis = new Lenis({ lerp: .11, syncTouch: true, syncTouchLerp: .09, touchInertiaMultiplier: 28, prevent: n => !!n.closest?.('.pinbox, .chips') }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault();
  const y = t.id === 'top' ? 0 : t.id === 'photos' && !still ? stageEnd : t.getBoundingClientRect().top + scrollY, skip = a.className === 'skip';
  // "See the photos" plays the whole camera sequence on the way down
  lenis && !skip ? lenis.scrollTo(y, { duration: t.id === 'photos' && scrollY < y ? 5.5 : 1.8, easing: k => -(Math.cos(Math.PI * k) - 1) / 2 }) : scrollTo(0, y);
  if (skip) search.focus({ preventScroll: true });
}));

/* ---------- Camera ---------- */
const stage = $('.stage'), canvas = $('.cam'), button = $('.shutter');
const cameraPreview = $('.camera-preview');
const stackedQ = matchMedia('(max-aspect-ratio: 23/20)'), stacked = () => stackedQ.matches; // text above and below the camera, not beside it
const heroBox = () => { const h = $('.h-right'), b = $('.hero-shutter'); return stacked() ? { stacked: true, top: h.offsetTop + h.offsetHeight, bottom: b.offsetTop - 8 } : { stacked: false, top: 66 }; };
let cam = null, modelReady; const ready = new Promise(r => { modelReady = r; });
try {
  cam = createCamera(canvas, {
    onReady(loaded) {
      if (loaded) requestAnimationFrame(() => { cameraPreview.hidden = true; });
      modelReady();
    },
    frame: heroBox
  });
} catch (e) { console.warn('3D camera unavailable', e); modelReady(); }
const S = cam ? cam.state : { iris: .55, y: 0 };
const heroY = () => stacked() ? -.75 : -1.3; S.y = heroY();
const heroRy = S.ry, heroRx = S.rx;
const deck = ['newborn_07', 'maternity_37', 'kids_43', 'wedding_08', 'kids_17', 'newborn_38', 'fashion_18', 'maternity_04', 'sibling_17', 'newborn_23'];
cam?.preload([small(deck[0])]);
let fired = 0;
const eject = () => {
  if (!cam) return;
  cam.eject(small(deck[fired++ % deck.length]), still);
  cam.preload([small(deck[fired % deck.length])]);
};
let firing = null;
function fire() {
  if (still) { eject(); return; }
  if (firing?.isActive()) return;
  button.classList.add('on'); setTimeout(() => button.classList.remove('on'), 160);
  firing = gsap.timeline().to(S, { press: 1, duration: .08 }).to(S, { iris: 0, duration: .11, ease: 'power2.in' }, 0).to(S, { kick: 1, duration: .07 }, .1)
    .add(eject, .12).to(S, { iris: .55, duration: .25, ease: 'power2.out' }, .19).to(S, { kick: 0, press: 0, duration: .25, ease: 'back.out(2)' }, .2);
}
button.onclick = fire;
if (cam) {
  const nx = e => [e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)];
  addEventListener('pointermove', e => { if (e.pointerType === 'touch' || scrollY > stageEnd) return; const [x, y] = nx(e); cam.point(x, -y); canvas.style.cursor = scrollY < innerHeight * .4 && cam.hit(x, y) ? 'pointer' : ''; }, { passive: true });
  canvas.addEventListener('click', e => { if (scrollY < innerHeight * .4 && cam.hit(...nx(e))) fire(); });
  addEventListener('resize', () => { cam.size(); if (scrollY < 5) S.y = heroY(); });
  document.fonts.ready.then(cam.size);
}

/* ---------- Scroll story ---------- */
const passers = still ? [] : ['maternity_48', 'kids_44', 'newborn_42', 'pre_13', 'fashion_00', 'kids_47', 'newborn_23', 'maternity_53', 'sibling_07', 'wedding_08', 'kids_10', 'maternity_04', 'family_00', 'newborn_37', 'fashion_25', 'pre_27'].map((f, k) => {
  const d = document.createElement('img'); d.className = 'passer'; d.fetchPriority = 'low'; d.decoding = 'async'; d.alt = ''; d.style.aspectRatio = 1 / PHOTOS.find(x => x.f === f).r; d.style.zIndex = 50 - k; $('.passers').append(d);
  return { d, src: small(f), a: k * 2.399 + .5, t0: .445 + k * .0165, tilt: ((k * 37) % 23) - 11 };
});
const wall = $('.wall'), wallHead = $('.wall-head');
// stageEnd: where the wall lets go and scrolls. storyLen: the full length of the story (phones let go a little before its end)
let P = 0, gridTop = 0, gridLeft = 0, stageEnd = 1, storyLen = 1, resting = false;
let storyImagesRequested = false;
let landingImagesRequested = false;
const sticky = $('.sticky'), land = () => mob() ? .87 : 1;
const measure = () => { gridTop = grid.offsetTop; gridLeft = grid.offsetLeft; stageEnd = Math.max(1, stage.offsetHeight - sticky.offsetHeight); storyLen = stageEnd / land(); resting = false; };
const easeIO = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
function paint() {
  const y = scrollY, past = y > stageEnd + innerHeight; P = clamp(0, 1, y / storyLen);
  if (!storyImagesRequested && P > .1 && P < .9) {
    storyImagesRequested = true;
    for (const { d, src } of passers) d.src = src;
  }
  if (!landingImagesRequested && !landed && P > .22 && P < .9) {
    landingImagesRequested = true;
    for (const pin of pins.slice(0, SETTLE)) $('img', pin.el).loading = 'eager';
  }
  if (past && resting) return; resting = past; // nothing here moves once you are down the wall
  passers.forEach(o => {
    const k = (P - o.t0) / .15; if (k <= 0 || k >= 1) { o.d.style.visibility = 'hidden'; return; }
    const s = .05 * Math.pow(28, k), D = Math.max(innerWidth, innerHeight) * .8;
    o.d.style.visibility = 'visible'; o.d.style.opacity = Math.min(1, k * 7);
    o.d.style.transform = `translate3d(${Math.cos(o.a) * D * s}px,${Math.sin(o.a) * D * s * .8}px,0) rotate(${o.tilt * (1 + k)}deg) scale(${s})`;
  });
  // CSS position:sticky holds the wall while the photos land on it
  const m = mob(); wall.style.visibility = P > .7 ? '' : 'hidden';
  wallHead.style.opacity = clamp(0, 1, (P - (m ? .77 : .85)) / .07);
  if (P > land() - .03 && !watching) { watching = true; pins.slice(SETTLE).forEach(p => io.observe(p.el)); }
  if (P < .7 && !search.value && cat === 'All') landed = false;
  for (let i = 0; i < SETTLE; i++) {
    const p = pins[i], k = landed ? 1 : clamp(0, 1, (P - .715 - i * (m ? .005 : .0075)) / (m ? .1 : .18)), st = p.inner.style;
    if (k <= 0) { st.visibility = 'hidden'; continue; } st.visibility = '';
    if (k >= 1) { if (st.transform) { st.transform = ''; p.el.style.zIndex = ''; } continue; }
    const e = easeIO(k), arc = Math.sin(Math.PI * e) * (i % 2 ? 1 : -1);
    const dx = innerWidth / 2 - (gridLeft + p.x + p.w / 2), dy = innerHeight / 2 - (gridTop + p.y + p.h / 2 - Math.max(0, y - stageEnd));
    p.el.style.zIndex = 40 - i;
    st.transform = `translate3d(${dx * (1 - e) - dy * arc * .35}px,${dy * (1 - e) + dx * arc * .35}px,0) rotate(${(i % 2 ? 1 : -1) * 34 * (1 - e)}deg) scale(${.02 + .98 * e + Math.sin(Math.PI * e) * .5})`;
  }
}

const nav = $('.nav'), contact = $('.contact'), processSection = $('#process'); let lastY = 0;
setupNavigation(nav);
const studioFilmTrigger = $('.studio-film-trigger');
const studioFilmPlayer = $('.studio-film-player');
const studioFilmClose = $('.studio-film-close');

studioFilmTrigger.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const frame = document.createElement('iframe');
  frame.title = 'Behind the scenes with Shashiclicks';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = studioFilmTrigger.dataset.embed;
  studioFilmPlayer.replaceChildren(frame);
  studioFilmPlayer.hidden = false;
  studioFilmClose.hidden = false;
  studioFilmTrigger.hidden = true;
  studioFilmClose.focus({ preventScroll: true });
});

studioFilmClose.addEventListener('click', () => {
  studioFilmPlayer.replaceChildren();
  studioFilmPlayer.hidden = true;
  studioFilmClose.hidden = true;
  studioFilmTrigger.hidden = false;
  studioFilmTrigger.focus({ preventScroll: true });
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const studioMedia = $('.studio-tour-media');
  gsap.from(studioMedia.children, {
    y: 36,
    opacity: .7,
    clipPath: 'inset(0 0 15% 0)',
    duration: .85,
    stagger: .13,
    ease: 'power3.out',
    clearProps: 'transform,opacity,clipPath',
    scrollTrigger: { trigger: studioMedia, start: 'top 88%', once: true },
  });

  gsap.from($('.contact-cols').children, {
    y: 18, opacity: .5, stagger: .08, duration: .7, ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: contact, start: 'top 94%', once: true },
  });
  gsap.from('.contact-name', {
    yPercent: 32, opacity: .35, duration: 1, ease: 'expo.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.contact-name', start: 'top 98%', once: true },
  });
});

const revealProcess = setupProcess(lenis);

function navState() {
  const y = scrollY; if (y === lastY && y) return;
  const process = processSection.getBoundingClientRect();
  const overDark = (process.top <= 40 && process.bottom > 40) || contact.getBoundingClientRect().top <= 40;
  nav.classList.toggle('dark', (!still && P > .47 && P < .74) || overDark);
  nav.classList.toggle('scrolled', y > 12);
  nav.classList.toggle('hide', y > innerHeight * .5 && y > lastY && !nav.contains(document.activeElement)); lastY = y;
}

if (!still) document.fonts.ready.then(() => {
  const splitB = SplitText.create('.story-b', { type: 'words' }), splitA = SplitText.create('.story-a', { type: 'lines', mask: 'lines' });
  const tall = stacked;
  gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: stage, start: 'top top', end: () => { measure(); return '+=' + storyLen; }, scrub: true, invalidateOnRefresh: true } })
    .to({}, { duration: 10 }, 0)
    .to('.h-left', { x: () => -innerWidth * (stacked() ? 1 : .6), duration: 1.3, ease: 'power2.in' }, .1).to('.h-right', { x: () => innerWidth * (stacked() ? 1 : .6), duration: 1.3, ease: 'power2.in' }, .1)
    .to('.fade-in', { y: 50, autoAlpha: 0, duration: .7, ease: 'power1.in' }, 0)
    .to(cameraPreview, { opacity: 0, duration: 1.1, ease: 'power1.in' }, .9)
    .fromTo(S, { suck: 0 }, { suck: 1, duration: 1.3, ease: 'power1.in', immediateRender: false }, 0)
    // It opens up
    .fromTo(S, { ry: heroRy, rx: heroRx, y: heroY, x: 0, zoom: 1, explode: 0, lift: 0, look: 1, floor: 1, hero: 1 }, { ry: -1.02, rx: .34, y: () => tall() ? .6 : -.35, x: () => tall() ? 1.15 : .75, zoom: () => tall() ? 1.42 : 1.06, explode: 1, lift: 1, look: .25, floor: 0, hero: 0, duration: 2.3, immediateRender: false }, .9)
    .set('.story-a', { visibility: 'visible' }, 1.9)
    .fromTo(splitA.lines, { yPercent: 115 }, { yPercent: 0, duration: .7, stagger: .12, ease: 'power3.out' }, 1.95)
    .to(splitA.lines, { yPercent: -115, duration: .4, stagger: .06, ease: 'power2.in' }, 3.35)
    .set('.story-a', { visibility: 'hidden' }, 4)
    // It turns to face you, and you go in
    .to(S, { ry: 0, rx: 0, x: 0, y: 0, zoom: 1, lift: 0, look: 0, duration: 1.2 }, 3.35)
    .to(S, { iris: 1, duration: .9 }, 4).to(S, { fly: 1, duration: 1.3, ease: 'power2.in' }, 4.15)
    .to('.ink', { opacity: 1, duration: .25, ease: 'none' }, 5.2)
    .set('.story-b', { visibility: 'visible' }, 5.5)
    .fromTo(splitB.words, { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .6, stagger: .07, ease: 'power2.out' }, 5.5)
    .to(splitB.words, { opacity: 0, scale: 1.6, duration: .45, stagger: .02, ease: 'power2.in' }, 6.95)
    .set('.story-b', { visibility: 'hidden' }, 7.7)
    // Flash, and you are at the wall
    .to('.flash', { opacity: 1, duration: .5, ease: 'power3.in' }, 7.35);

  const st = SplitText.create('.statement', { type: 'words' });
  gsap.fromTo(st.words, { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 82%', end: 'bottom 45%', scrub: true } });
  $$('.ph').forEach(el => {
    gsap.fromTo(el, { clipPath: 'circle(8% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 35%', scrub: true } });
    gsap.fromTo($('img', el), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } });
  });
  const q = SplitText.create('blockquote p', { type: 'lines', mask: 'lines' });
  gsap.from(q.lines, { yPercent: 115, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: 'blockquote', start: 'top 80%' } });
  measure();
});

/* ---------- Frame loop ---------- */
measure(); ScrollTrigger.addEventListener('refresh', measure);
gsap.ticker.add(t => { if (!still) paint(); navState(); if (cam && scrollY < (still ? innerHeight : storyLen * .6)) cam.render(still ? 0 : t); });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; layout(); } measure(); });
addEventListener('load', () => { measure(); ScrollTrigger.refresh(); });

/* ---------- Opening: an iris, then three frames ---------- */
const fillP = $('.iris-fill'), lineP = $('.iris-lines'), N = 9, I = { r: 0, a: 0 };
function iris() {
  const w = innerWidth, h = innerHeight, R = Math.hypot(w, h), cx = w / 2, cy = h / 2, ang = k => I.a + k / N * Math.PI * 2;
  let hole = '', ln = '';
  for (let k = 0; k < N; k++) {
    const x = cx + Math.cos(ang(k)) * I.r, y = cy + Math.sin(ang(k)) * I.r, a = ang(k) + Math.PI / 2 - Math.PI / N;
    hole += `${k ? 'L' : 'M'}${x} ${y}`; ln += `M${x} ${y}L${x + Math.cos(a) * R} ${y + Math.sin(a) * R}`;
  }
  fillP.setAttribute('d', `M0 0H${w}V${h}H0Z${hole}Z`); lineP.setAttribute('d', ln);
}
if (still) { $('.iris').remove(); for (let k = 0; k < 7; k++) eject(); }
else {
  scrollTo(0, 0); iris();
  const R = Math.hypot(innerWidth, innerHeight) * .62;
  gsap.timeline({ delay: .25 })
    .to(I, { r: R * .16, a: .6, duration: .6, ease: 'power2.out', onUpdate: iris })
    .to(I, { r: R * .07, a: .35, duration: .25, ease: 'power2.in', onUpdate: iris })
    .to(I, { r: R, a: 1.9, duration: 1.05, ease: 'expo.inOut', onUpdate: iris, onComplete: () => $('.iris').remove() })
    .call(revealProcess)
    .from('.ln i', { yPercent: 125, duration: 1.1, stagger: .09, ease: 'expo.out' }, '-=.45')
    .from('.fade-in > *', { y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power2.out' }, '<.3');
  // Photos rise from behind the camera until the arc is full, then a few more at a slower pace
  Promise.all([ready, new Promise(r => setTimeout(r, 1900))]).then(() => {
    let n = 0; const next = () => { if (n++ >= 16) return; if (scrollY < 40 && !document.hidden) fire(); gsap.delayedCall(n < 8 ? .75 : 3.2, next); }; next();
  });
}
