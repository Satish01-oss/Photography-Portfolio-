import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './detail-page.js';

gsap.registerPlugin(ScrollTrigger);
const header = document.querySelector('.nav');
const cover = document.querySelector('.journal-cover');
const gallery = document.querySelector('.cover-gallery');
const choices = [...gallery.querySelectorAll('button')];
const portraits = [...cover.querySelectorAll('.cover-portraits img')];
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let selected = 0;
let portraitRequest = 0;

function updateHeader() {
  header.classList.toggle('dark', cover.getBoundingClientRect().bottom > header.offsetHeight);
  header.classList.toggle('scrolled', scrollY > 12);
}
addEventListener('scroll', updateHeader, { passive: true });
addEventListener('resize', updateHeader);
updateHeader();

gallery.hidden = false;
async function showPortrait(index) {
  const request = ++portraitRequest;
  if (index === selected) return;
  const next = portraits[index];
  // Decode the chosen cover before the wipe. The previous cover stays visible
  // while this image loads or if the request fails.
  next.loading = 'eager';
  try {
    await next.decode();
  } catch {
    return;
  }
  if (request !== portraitRequest) return;
  const previous = portraits[selected];
  selected = index;
  for (const [i, button] of choices.entries()) {
    button.setAttribute('aria-pressed', String(i === index));
    portraits[i].hidden = portraits[i] !== previous && i !== index;
    portraits[i].style.zIndex = i === index ? '1' : '0';
  }
  gsap.killTweensOf(portraits);
  gsap.set(portraits, { clearProps: 'clipPath,transform' });
  if (!motion.matches) {
    previous.hidden = true;
    return;
  }
  gsap.fromTo(next, { clipPath: 'inset(0 0 0 100%)', scale: 1.08 }, {
    clipPath: 'inset(0 0 0 0%)', scale: 1, duration: .78, ease: 'power3.inOut',
    onComplete: () => { previous.hidden = true; }
  });
}
choices.forEach((button, index) => {
  button.addEventListener('click', () => showPortrait(index));
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !navigator.connection?.saveData) {
      portraits[index].loading = 'eager';
    }
  }, { once: true });
});
gallery.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const step = event.key === 'ArrowRight' ? 1 : -1;
  const next = (choices.indexOf(event.target) + step + choices.length) % choices.length;
  choices[next].focus();
  showPortrait(next);
});

const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.cover-story > *, .cover-bottom', {
    opacity: 0, y: 22, stagger: .075, duration: .85, ease: 'power3.out', clearProps: 'transform,opacity'
  });
  gsap.from('.cover-portraits', { scale: 1.07, duration: 1.45, ease: 'power3.out' });
  gsap.to('.cover-portraits', {
    yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: cover, start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.from('.guide-index nav a', {
    y: 24, duration: .8, stagger: .075, ease: 'power3.out', clearProps: 'transform',
    scrollTrigger: { trigger: '.guide-index nav', start: 'top 95%', once: true }
  });
});

const modal = document.querySelector('.guide-modal');
const photo = modal.querySelector('.guide-photo img');
const pages = modal.querySelector('.guide-pages');
const spread = modal.querySelector('.guide-spread');
const featured = document.createDocumentFragment();
featured.append(...[...pages.childNodes].map(node => node.cloneNode(true)));
let opener;

function openGuide(link, post) {
  opener = link;
  const portrait = link.querySelector('img') || portraits[selected];
  photo.src = post ? link.dataset.cover : portrait.src.replace('/img/s/', '/img/l/');
  photo.alt = post ? link.dataset.coverAlt : portrait.alt;
  pages.replaceChildren((post?.content || featured).cloneNode(true));
  modal.showModal();
  // Phones scroll the whole spread. Wider layouts scroll just the text.
  // Reset both after the dialog has its layout, including after a resize.
  spread.scrollTo({ top: 0, behavior: 'instant' });
  pages.scrollTo({ top: 0, behavior: 'instant' });
  if (motion.matches) {
    modal.animate([{ opacity: 0, transform: 'translateY(20px) scale(.975)' }, { opacity: 1, transform: 'none' }],
      { duration: 390, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
}

if (typeof modal.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-read], [data-post]')) {
    const post = link.dataset.post ? document.getElementById('journal-' + link.dataset.post) : null;
    if (link.dataset.post && !post) continue;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openGuide(link, post);
    });
  }
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
  });
}
