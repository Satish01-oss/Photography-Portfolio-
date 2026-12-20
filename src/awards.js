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
// Switch the header to a light surface as the photograph clears it.
function syncHeader() {
  const pinned = honours.classList.contains('animated');
  // A restored scroll position can skip the animation callbacks on first load.
  const inAward = pinned && scrollY > (honours.offsetHeight - opening.offsetHeight) * .46;
  opening.inert = inAward;
  award.inert = pinned && !inAward;
  const overPhoto = scrollY < (pinned
    ? opening.offsetHeight * .15 : opening.offsetHeight - header.offsetHeight);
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

media.add('(prefers-reduced-motion: no-preference) and (min-height: 630px)', () => {
  honours.classList.add('animated');
  const startLink = opening.querySelector('a');
  // Keep native fragment navigation aimed at the end of the sticky scene.
  const anchor = document.createElement('div');
  award.removeAttribute('id');
  anchor.id = 'recognition';
  anchor.className = 'recognition-stop';
  honours.prepend(anchor);
  const target = () => Math.max(0, honours.offsetHeight - honours.querySelector('.honours-stage').offsetHeight);
  let focusAfterJump = false;
  function jumpToAward(event) {
    if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    focusAfterJump = event?.detail === 0;
    if (location.hash !== '#recognition') history.pushState(null, '', '#recognition');
    window.scrollTo({top:target(),behavior:event ? 'smooth' : 'instant'});
  }
  function followHash() {
    if (location.hash === '#recognition') jumpToAward();
    if (location.hash === '#top') window.scrollTo(0,0);
  }
  startLink.addEventListener('click', jumpToAward);
  window.addEventListener('hashchange',followHash);
  const copy = opening.querySelector('.award-copy');
  const sequence = gsap.timeline({
    defaults: {ease:'power2.inOut'},
    scrollTrigger: {
      trigger: honours, start:'top top', end:'bottom bottom', scrub: .32,
      invalidateOnRefresh: true
    },
    onUpdate() {
      if (focusAfterJump && this.progress() > .94) {
        focusAfterJump = false;
        award.querySelector('a').focus({preventScroll: true});
      }
    }
  });
  // Move all three portraits as one to reveal the certificate.
  sequence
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
    window.removeEventListener('load', followOnLoad);
    anchor.remove();
    award.id = 'recognition';
    startLink.removeEventListener('click',jumpToAward);
    window.removeEventListener('hashchange',followHash);
    honours.classList.remove('animated');
    syncHeader();
  };
});

// Native dialog handles keyboard focus and Escape.
const proof = document.querySelector('.proof');
document.querySelectorAll('[data-enlarge]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    proof.showModal();
  });
});
proof.querySelector('button').addEventListener('click', () => proof.close());
proof.addEventListener('click', event => {
  if (event.target === proof) proof.close();
});

const controls = document.querySelector('.quote-controls');
const quotes = [...document.querySelectorAll('.quotes blockquote')];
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
