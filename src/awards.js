import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setupNavigation } from './navigation.js';

gsap.registerPlugin(ScrollTrigger);
const header = document.querySelector('.awards-nav');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const honours = document.querySelector('.honours');
const opening = document.querySelector('.opening');
const award = document.querySelector('.certificate');
const print = document.querySelector('.certificate-print');
setupNavigation(header);
const scene = document.querySelector('.portfolio-scene');
let awardSequence = null;
// Switch the header to a light surface as the photograph clears it.
function syncHeader() {
  const pinned = awardSequence !== null;
  // Follow the rendered playhead because the scrub can trail rapid scrolling.
  const progress = awardSequence?.progress() ?? 0;
  const inAward = pinned && progress >= .46;
  opening.inert = inAward;
  award.inert = pinned && !inAward;
  const overPhoto = pinned
    ? progress < .20
    : opening.getBoundingClientRect().bottom > header.offsetHeight;
  header.classList.toggle('dark', overPhoto);
  header.classList.toggle('scrolled', !overPhoto);
}
window.addEventListener('scroll', syncHeader, {passive: true});
window.addEventListener('resize', syncHeader);
syncHeader();

const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.opening h1', { y: 34, opacity: 0, duration: 1, ease: 'power4.out' });
  gsap.from('.opening p, .opening a', { y: 18, opacity: 0, duration: .7, delay: .35, stagger: .1 });
  gsap.from('.portfolio-shots', { scale: 1.08, duration: 1.8, ease: 'power3.out' });
  document.querySelectorAll('.winner').forEach(row => {
    const figure = row.querySelector('figure');
    gsap.from(figure, {
      clipPath: 'inset(12% 18% 12% 18% round 48%)',
      scrollTrigger: { trigger: row, start: 'top 94%', end: 'top 36%', scrub: .45 }
    });
    gsap.fromTo(figure.querySelector('img'), { scale: 1.21, yPercent: -7 }, {
      scale: 1.21, yPercent: 7, ease: 'none',
      scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true }
    });
    gsap.from(row.querySelectorAll('.winner-copy > *'), {
      y: 36, opacity: 0, stagger: .08, duration: .85, ease: 'power3.out',
      scrollTrigger: { trigger: row, start: 'top 85%', once: true }
    });
  });
  gsap.from('.review-inner', {
    y: 40, opacity: 0, duration: .85, ease: 'power3.out',
    scrollTrigger: { trigger: '.awards-reviews', start: 'top 80%', once: true }
  });
});

const pinnedMotion = '(prefers-reduced-motion: no-preference) and (min-height: 630px), '
  + '(prefers-reduced-motion: no-preference) and (min-height: 560px) and (max-width: 820px) and (orientation: portrait)';
media.add(pinnedMotion, () => {
  honours.classList.add('animated');
  const startLink = opening.querySelector('a');
  // Keep native fragment navigation aimed at the end of the sticky scene.
  const anchor = document.createElement('div');
  award.removeAttribute('id');
  anchor.id = 'recognition';
  anchor.className = 'recognition-stop';
  honours.prepend(anchor);
  const stage = honours.querySelector('.honours-stage');
  const distance = () => honours.offsetHeight - stage.offsetHeight;
  const target = () => Math.round(honours.getBoundingClientRect().top + window.scrollY + distance());
  let focusAfterJump = false;
  function settleFocus() {
    if (!focusAfterJump || (awardSequence?.progress() ?? 0) <= .94) return;
    focusAfterJump = false;
    award.querySelector('a').focus({ preventScroll: true });
  }
  function jumpToAward(event) {
    if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    focusAfterJump = event?.detail === 0;
    if (location.hash !== '#recognition') history.pushState(null, '', '#recognition');
    window.scrollTo({top:target(),behavior:event ? 'smooth' : 'instant'});
    settleFocus();
  }
  function followHash() {
    if (location.hash === '#recognition') jumpToAward();
    if (location.hash === '#top') window.scrollTo(0,0);
  }
  startLink.addEventListener('click', jumpToAward);
  window.addEventListener('hashchange',followHash);
  const copy = opening.querySelector('.award-copy');
  awardSequence = gsap.timeline({
    defaults: {ease:'power2.inOut'},
    scrollTrigger: {
      trigger: honours, start:'top top', end: () => '+=' + distance(), scrub: .32,
      invalidateOnRefresh: true
    },
    onUpdate() {
      syncHeader();
      settleFocus();
    }
  });
  // Move all three portraits as one to reveal the certificate.
  awardSequence
    .to(copy, { y: -42, autoAlpha: 0, duration: .27 }, 0)
    .to(scene, { scale: 1.08, duration: .66 }, 0)
    .fromTo(scene, { clipPath: 'inset(0% 0% 0% 0%)' },
      { clipPath: 'inset(100% 0% 0% 0%)', duration: .56, ease: 'power2.inOut' }, .08)
    .to(opening, { autoAlpha: 0, duration: .12 }, .53)
    .fromTo(print, { scale: .8, autoAlpha: 0, rotation: -5, yPercent: 12 },
      { scale: 1, autoAlpha: 1, rotation: 0, yPercent: 0, duration: .58 }, .18)
    .fromTo(award.querySelector('.award-copy'), { autoAlpha: 0, y: 48 },
      { autoAlpha: 1, y: 0, duration: .39 }, .18)
    .set(award, { visibility: 'visible' }, 1);
  syncHeader();
  const followOnLoad = () => {
    if (location.hash === '#recognition') requestAnimationFrame(followHash);
  };
  if (document.readyState === 'complete') followOnLoad();
  else window.addEventListener('load', followOnLoad, { once: true });
  return () => {
    awardSequence = null;
    window.removeEventListener('load', followOnLoad);
    anchor.remove();
    award.id = 'recognition';
    startLink.removeEventListener('click',jumpToAward);
    window.removeEventListener('hashchange',followHash);
    honours.classList.remove('animated');
    syncHeader();
  };
});

// Desktop and phone show the same certificate, loaded when requested.
const proof = document.querySelector('.proof');
const proofLinks = [...document.querySelectorAll('[data-enlarge]')];
const certificates = [...new Map(proofLinks.map(link => [link.href, link])).values()];
const proofImage = proof.querySelector('img');
const proofCaption = proof.querySelector('figcaption');
const proofPaging = proof.querySelector('.proof-paging');
let proofIndex = 0;
let proofOpener;
function showCertificate(index) {
  proofIndex = (index + certificates.length) % certificates.length;
  const link = certificates[proofIndex];
  proofImage.src = link.href;
  proofCaption.textContent = link.dataset.enlarge;
  proofPaging.querySelector('span').textContent = (proofIndex + 1) + ' / ' + certificates.length;
}
proofPaging.hidden = certificates.length < 2;
for (const link of proofLinks) {
  if (typeof proof.showModal !== 'function') break;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    proofOpener = link;
    showCertificate(certificates.findIndex(certificate => certificate.href === link.href));
    proof.showModal();
  });
}
proofPaging.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => showCertificate(proofIndex + (index === 0 ? -1 : 1)));
});
proof.querySelector('.proof-close').addEventListener('click', () => proof.close());
proof.addEventListener('keydown', event => {
  if (certificates.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
  event.preventDefault();
  showCertificate(proofIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});
proof.addEventListener('close', () => proofOpener?.focus({ preventScroll: true }));
proof.addEventListener('click', event => {
  if (event.target === proof) proof.close();
});

const controls = document.querySelector('.quote-controls');
const quotes = [...document.querySelectorAll('.quotes > figure')];
let active = 0;
function selectQuote(index) {
  active = (index + quotes.length) % quotes.length;
  quotes.forEach((quote,i) => {
    quote.style.visibility = i === active ? 'visible' : 'hidden';
  });
  controls.querySelector('span').textContent = (active + 1) + ' / ' + quotes.length;
}
controls.querySelectorAll('button').forEach((button,index) => {
  const step = index === 0 ? -1 : 1;
  button.addEventListener('click', () => {
    selectQuote(active + step);
    if (motion.matches) quotes[active].animate(
      [{opacity:0,transform:'translateX(' + step * 36 + 'px)'},{opacity:1,transform:'none'}],
      {duration:460,easing:'cubic-bezier(.16,1,.3,1)'}
    );
  });
});
controls.hidden = false;
document.querySelector('.quotes').classList.add('slides');
selectQuote(0);
ScrollTrigger.refresh();
