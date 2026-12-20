import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setupNavigation } from './navigation.js';

gsap.registerPlugin(ScrollTrigger);
const header = document.querySelector('.gear-nav');
const hero = document.querySelector('.kit-hero');
const kit = document.querySelector('#kit');
const controls = document.querySelector('.kit-filters');
const items = [...document.querySelectorAll('.kit-item')];
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
setupNavigation(header);

function syncHeader() {
  const edge = kit.getBoundingClientRect().top;
  header.classList.toggle('dark', edge > header.offsetHeight);
  header.classList.toggle('scrolled', scrollY > 16);
}
addEventListener('scroll', syncHeader, {passive:true});
addEventListener('resize', syncHeader);
syncHeader();

// Keep the catalogue itself in normal flow for anchor jumps and browser Back.
function filter(kind) {
  for (const button of controls.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === kind));
  }
  for (const item of items) item.hidden = kind !== 'kit' && item.dataset.kind !== kind;
  const shown = items.filter(item => !item.hidden);
  controls.querySelector('output').value = shown.length + ' items';
  if (motion.matches) {
    gsap.fromTo(shown, {opacity:.3,y:20}, {
      opacity:1, y:0, stagger:.035, duration:.46, ease:'power3.out', overwrite:true, clearProps:'opacity,transform'
    });
  }
  ScrollTrigger.refresh();
}
controls.hidden = false;
const category = () => ['#lenses','#cameras'].includes(location.hash) ? location.hash.slice(1) : 'kit';
function jumpToKit() {
  filter(category());
  kit.focus({preventScroll:true});
  kit.scrollIntoView({behavior:motion.matches ? 'smooth' : 'instant'});
}
for (const link of hero.querySelectorAll('a:not([href="#studio-kit"])')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,'',link.hash);
    jumpToKit();
  });
}
controls.addEventListener('click', event => {
  const kind = event.target.dataset.filter;
  if (!kind) return;
  history.replaceState(null,'','#'+kind);
  filter(kind);
});
function restoreFilter() {
  if (category() !== 'kit' || location.hash === '#kit') {
    filter(category());
    kit.scrollIntoView();
  }
}
addEventListener('hashchange', restoreFilter);
addEventListener('load', restoreFilter, {once:true});

const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.kit-intro > *, .kit-index a', {
    y:26, opacity:0, duration:.85, stagger:.085, ease:'power3.out', clearProps:'opacity,transform'
  });
  gsap.from('.kit-cover img', {scale:1.08,duration:1.6,ease:'power3.out'});
  gsap.fromTo('.studio-set-shade', {opacity:.65}, {
    opacity:0, ease:'none',
    scrollTrigger:{trigger:'.studio-set',start:'top 100%',end:'top 50%',scrub:true}
  });
  gsap.from('.studio-kit-list li', {
    y:16, stagger:.085, duration:.8, ease:'expo.out', clearProps:'transform',
    scrollTrigger:{trigger:'.studio-kit-list',start:'top 96%',once:true}
  });
});

// The iris opens from the glass, with a separate origin for the portrait crop.
media.add('(min-height:630px) and (prefers-reduced-motion:no-preference)', () => {
  const surface = kit.querySelector('.kit-surface');
  const photo = hero.querySelector('img');
  // Map the lens centre in the 1672 × 941 photograph through object-fit: cover.
  function origin() {
    const w = photo.offsetWidth, h = photo.offsetHeight;
    const scale = Math.max(w / 1672, h / 941);
    const [x, y] = getComputedStyle(photo).objectPosition.split(' ').map(parseFloat);
    return (1115 * scale + (w - 1672 * scale) * x / 100) + 'px ' +
      (566 * scale + (h - 941 * scale) * y / 100) + 'px';
  }
  const circle = radius => 'circle(' + radius + 'vmax at ' + origin() + ')';
  function focusKit(event) {
    if (event.target !== kit && kit.getBoundingClientRect().top > 0) kit.scrollIntoView();
  }
  kit.addEventListener('focusin', focusKit);
  gsap.set(hero, {position:'sticky',top:0});
  const sequence = gsap.timeline({
    scrollTrigger:{
      trigger:kit, start:()=>'top '+hero.offsetHeight+'px', end:'top top',
      scrub:true, invalidateOnRefresh:true,
      onUpdate:({progress})=>{
        hero.inert = progress > .45;
      }
    }
  });
  sequence
    .to('.kit-intro,.kit-index',{autoAlpha:0,y:-44,duration:.32},0)
    .to('.kit-cover',{scale:2.55,transformOrigin:origin,duration:.92,ease:'power2.inOut'},0)
    .fromTo(surface,{y:()=>-hero.offsetHeight},{y:0,ease:'none',duration:1},0)
    .fromTo(surface,{clipPath:()=>circle(0)},
      {clipPath:()=>circle(120),duration:.6,ease:'power2.inOut'},.4)
    .from('.kit-surface > .kit-width',{opacity:0,y:32,duration:.27,ease:'power2.out'},.59)
    .set(surface,{clearProps:'clipPath,transform'},1);
  return () => {
    hero.inert = false;
    kit.removeEventListener('focusin', focusKit);
  };
});

// The hotspot hrefs still lead to the equipment cards when JavaScript is unavailable.
const studioSet = document.querySelector('.studio-set');
const studioPhoto = studioSet.querySelector('img');
const studioMarkers = studioSet.querySelector('.studio-markers');
const studioReset = studioSet.querySelector('.studio-reset');
const studioDetail = studioSet.querySelector('.studio-detail');
const compactStudio = matchMedia('(max-width: 820px)');
let studioSelection;
let studioTransition;

function studioCrop(marker) {
  const [x, y, scale] = marker.dataset.crop.split(' ').map(Number);
  const targetX = compactStudio.matches ? 50 : x > 70 ? 71 : 31;
  const targetY = y < 30 ? 36 : 50;
  const offset = (point, target) => gsap.utils.clamp(100 - 100 * scale, 0, target - point * scale);
  return {scale, xPercent:offset(x, targetX), yPercent:offset(y, targetY)};
}

function openStudioDetail(marker) {
  studioSelection = marker;
  const card = document.getElementById(marker.hash.slice(1));
  studioSet.dataset.selected = card.id;
  studioReset.hidden = false;
  studioReset.focus({preventScroll:true});
  studioMarkers.hidden = true;
  if (studioReset.getBoundingClientRect().top < header.offsetHeight) {
    studioSet.scrollIntoView({block:'start', behavior:motion.matches ? 'smooth' : 'instant'});
  }

  studioTransition = gsap.to(studioPhoto, {
    ...studioCrop(marker), duration:motion.matches ? .68 : 0, ease:'power3.inOut',
    onComplete() {
      // Copy from the existing card so the description and affiliate URL stay in sync.
      studioDetail.replaceChildren(...Array.from(card.children, part => part.cloneNode(true)));
      if (motion.matches) {
        gsap.from(studioDetail, {autoAlpha:0, y:12, duration:.32, ease:'power2.out', clearProps:'opacity,visibility,transform'});
      }
      if (studioDetail.getBoundingClientRect().bottom > window.innerHeight) {
        studioDetail.scrollIntoView({block:'nearest', behavior:motion.matches ? 'smooth' : 'instant'});
      }
    }
  });
}

function resetStudio() {
  if (!studioSelection) return;
  const marker = studioSelection;
  studioSelection = null;
  studioTransition?.kill();
  gsap.killTweensOf(studioDetail);
  gsap.set(studioDetail, {clearProps:'opacity,visibility,transform'});
  studioDetail.replaceChildren();
  studioTransition = gsap.to(studioPhoto, {
    scale:1, xPercent:0, yPercent:0, duration:motion.matches ? .48 : 0, ease:'power3.out',
    onComplete() {
      delete studioSet.dataset.selected;
      studioMarkers.hidden = false;
      marker.focus();
      studioReset.hidden = true;
    }
  });
}

for (const marker of studioMarkers.querySelectorAll('a')) {
  marker.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openStudioDetail(marker);
  });
}
studioReset.addEventListener('click', resetStudio);
studioSet.addEventListener('keydown', event => {
  if (event.key === 'Escape' && studioSelection) {
    event.preventDefault();
    resetStudio();
  }
});
compactStudio.addEventListener('change', () => {
  if (!studioSelection) return;
  studioTransition?.progress(1);
  gsap.set(studioPhoto, studioCrop(studioSelection));
});
motion.addEventListener('change', () => {
  if (!motion.matches) {
    studioTransition?.progress(1);
    gsap.killTweensOf(studioDetail);
    gsap.set(studioDetail, {clearProps:'opacity,visibility,transform'});
  }
});

// Use the visible list as the source for both the preview and its shopping link.
const dialog = document.querySelector('.kit-dialog');
const preview = dialog.querySelector('.kit-preview');
const paging = dialog.querySelector('.kit-paging');
let selection = [];
let active = 0;
function showProduct(index) {
  active = (index + selection.length) % selection.length;
  const item = selection[active];
  const copy = document.createElement('div');
  for (const part of item.querySelectorAll('.kit-type,h3,.kit-note,.shop-link')) {
    copy.append(part.cloneNode(true));
  }
  const title = document.createElement('h2');
  title.id = 'product-title';
  title.textContent = copy.querySelector('h3').textContent;
  copy.querySelector('h3').replaceWith(title);
  const note = document.createElement('small');
  note.textContent = 'We may earn a commission on qualifying purchases.';
  copy.append(note);
  const image = item.querySelector('img').cloneNode();
  image.loading = 'eager';
  preview.replaceChildren(image,copy);
  paging.querySelector('span').textContent = (active+1)+' / '+selection.length;
  if (motion.matches) preview.animate([{opacity:.45, transform:'translateY(10px)'},{opacity:1, transform:'none'}],{duration:280});
}
items.forEach(item => {
  const view = item.querySelector('.kit-view');
  view.setAttribute('aria-haspopup','dialog');
  view.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selection = items.filter(node => !node.hidden);
    showProduct(selection.indexOf(item));
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
paging.querySelectorAll('button').forEach((button,i) => {
  button.addEventListener('click', () => showProduct(active + (i ? 1 : -1)));
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showProduct(active-1);
  if (event.key === 'ArrowRight') showProduct(active+1);
});
dialog.querySelector('.kit-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
ScrollTrigger.refresh();
