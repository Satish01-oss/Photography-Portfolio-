import { setupNavigation } from './navigation.js';
import { serviceDetails } from './service-details.js';
import { setupPrintFlight } from './print-flight.js';

const header = document.querySelector('.services-nav');
const footer = document.querySelector('.contact');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
setupNavigation(header);
document.documentElement.classList.add('js');

function syncHeader() {
  header.classList.toggle('scrolled', window.scrollY > 12);
  header.classList.toggle('dark', footer.getBoundingClientRect().top <= 40);
}
window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', syncHeader);
syncHeader();

const hero = document.querySelector('.services-hero');
const scene = hero.querySelector('.print-scene');
function movePrints(x, y) {
  scene.style.setProperty('--x', x + 'px');
  scene.style.setProperty('--y', y + 'px');
}
hero.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  const rect = hero.getBoundingClientRect();
  movePrints((event.clientX / rect.width - .5) * 30, ((event.clientY - rect.top) / rect.height - .5) * 25);
});
hero.addEventListener('pointerleave', () => movePrints(0, 0));

function setupDeck() {
  const section = document.querySelector('#catalogue');
  const deck = section.querySelector('.services-cards');
  const cards = [...deck.children];
  const controls = section.querySelector('.deck-controls');
  const play = controls.querySelector('.deck-play');
  const status = controls.querySelector('.deck-status');
  const count = controls.querySelector('.deck-count');
  const total = cards.length;
  const dialog = document.querySelector('#service-dialog');
  const dialogBody = dialog.querySelector('.service-dialog-body');
  const dialogPhoto = dialog.querySelector('img');
  const dialogTitle = dialog.querySelector('h2');
  const dialogIntro = dialog.querySelector('.service-dialog-intro');
  const dialogOptions = dialog.querySelector('.service-dialog-options');
  const dialogNote = dialog.querySelector('.service-dialog-note');
  const dialogLink = dialog.querySelector('.service-dialog-inquiry');
  const dialogPage = dialog.querySelector('.service-dialog-page');
  const detailsButtons = cards.map(card => card.querySelector('.service-details'));
  const inquiryLinks = cards.map(card => card.querySelector('.service-inquiry'));
  const galleryLinks = cards.map(card => card.querySelector('.service-gallery-link'));
  let current = 0;
  let rotating = motion.matches;
  let visible = false;
  let photosReady = true;
  let timer;
  let pointer;
  let suppressClick = false;

  function schedule() {
    clearTimeout(timer);
    play.classList.toggle('playing', rotating);
    play.setAttribute('aria-label', rotating ? 'Pause slideshow' : 'Play slideshow');
    if (rotating && photosReady && visible && !document.hidden) timer = setTimeout(() => show(current + 1), 4600);
  }

  function show(index, manual = false) {
    if (manual) rotating = false;
    current = (index + total) % total;
    const half = Math.floor(total / 2);
    cards.forEach((card, i) => {
      // Recycle distant cards out of sight so wrapping never crosses the active photo.
      const slot = (i - current + total + half) % total - half;
      card.style.setProperty('--slot', slot);
      card.style.setProperty('--distance', Math.abs(slot));
      card.dataset.visible = String(Math.abs(slot) <= 2);
      card.inert = Math.abs(slot) > 2;
      card.classList.toggle('active', slot === 0);
      detailsButtons[i].tabIndex = slot === 0 ? 0 : -1;
      inquiryLinks[i].tabIndex = slot === 0 ? 0 : -1;
      if (galleryLinks[i]) galleryLinks[i].tabIndex = slot === 0 ? 0 : -1;
    });
    count.textContent = String(current + 1).padStart(2, '0') + ' / ' + total;
    if (manual) status.textContent = cards[current].querySelector('h3').textContent + ', ' + (current + 1) + ' of ' + total;
    schedule();
  }

  function selectHash() {
    const target = document.getElementById(location.hash.slice(1))?.closest('.service-card');
    if (!target) return;
    show(cards.indexOf(target), true);
    section.scrollIntoView({ behavior: 'instant' });
  }

  function openDetails(card) {
    const index = cards.indexOf(card);
    const photo = card.querySelector('img');
    const details = serviceDetails[card.id];
    show(index, true);
    dialogTitle.textContent = card.querySelector('h3').textContent;
    dialogIntro.textContent = card.querySelector('.service-copy p').textContent;
    dialogPhoto.src = photo.src;
    dialogPhoto.alt = photo.alt;
    dialogNote.textContent = details.note;
    dialogLink.href = inquiryLinks[index].href;
    const portfolio = card.querySelector('.service-gallery-link');
    const page = portfolio?.href || details.page;
    dialogPage.hidden = !page;
    if (page) {
      dialogPage.href = page;
      dialogPage.querySelector('.service-dialog-page-label').textContent =
        portfolio?.querySelector('.gallery-label')?.textContent || details.pageLabel || 'View session page';
    }
    dialogOptions.replaceChildren(...details.options.map(option => {
      const item = document.createElement('li');
      item.textContent = option;
      return item;
    }));
    dialog.showModal();
    dialogBody.scrollTop = 0;
  }

  section.setAttribute('aria-roledescription', 'carousel');
  detailsButtons.forEach(button => { button.hidden = false; });
  controls.hidden = false;
  deck.classList.add('is-deck');
  show(0);
  const finishFlight = setupPrintFlight(hero, deck, motion, ready => {
    photosReady = ready;
    schedule();
  }, () => show(0));
  selectHash();
  requestAnimationFrame(() => requestAnimationFrame(() => deck.classList.add('ready')));
  window.addEventListener('hashchange', selectHash);
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, { threshold: .35 }).observe(deck);
  motion.addEventListener('change', () => {
    rotating = false;
    movePrints(0, 0);
    schedule();
  });
  play.addEventListener('click', () => {
    rotating = !rotating;
    schedule();
  });
  controls.querySelector('.deck-prev').addEventListener('click', () => show(current - 1, true));
  controls.querySelector('.deck-next').addEventListener('click', () => show(current + 1, true));
  section.addEventListener('focusin', event => {
    if (event.target !== play || event.target.matches(':focus-visible')) {
      rotating = false;
      schedule();
    }
  });
  section.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const fromCard = deck.contains(event.target);
    show(current + (event.key === 'ArrowLeft' ? -1 : 1), true);
    if (fromCard) detailsButtons[current].focus({ preventScroll: true });
  });

  deck.addEventListener('click', event => {
    if (suppressClick && event.detail > 0) {
      event.preventDefault();
      return;
    }
    if (event.target.closest('.service-inquiry, .service-gallery-link')) return;
    const card = event.target.closest('.service-card');
    if (card) openDetails(card);
  });
  dialog.querySelector('.service-dialog-close').addEventListener('click', () => dialog.close());
  let backdropPressed = false;
  dialog.addEventListener('pointerdown', event => { backdropPressed = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdropPressed && event.target === dialog) dialog.close();
    backdropPressed = false;
  });
  dialog.addEventListener('close', () => detailsButtons[current].focus({ preventScroll: true }));

  deck.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (event.target.closest('.service-inquiry, .service-gallery-link') || !event.target.closest('.service-card')) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    rotating = false;
    schedule();
  });

  deck.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    if (!pointer.dragging) {
      if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(event.clientY - pointer.y)) return;
      finishFlight();
      pointer.dragging = true;
      deck.setPointerCapture(event.pointerId);
    }
    if (motion.matches) {
      deck.classList.add('dragging');
      const limit = deck.clientWidth * .7;
      deck.style.setProperty('--drag-x', Math.max(-limit, Math.min(limit, dx)) + 'px');
    }
  });

  function endDrag(event) {
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dragged = pointer.dragging;
    suppressClick = dragged;
    pointer = undefined;
    deck.classList.remove('dragging');
    deck.style.removeProperty('--drag-x');
    if (event.type === 'pointerup' && dragged && Math.abs(dx) > 40) {
      show(current - Math.sign(dx), true);
    }
  }
  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);
  deck.addEventListener('lostpointercapture', event => {
    if (event.target === deck) endDrag(event);
  });
}
setupDeck();

const comparison = document.querySelector('#photo-comparison');
const range = comparison.querySelector('input');
function syncComparison() {
  comparison.style.setProperty('--split', range.value + '%');
  range.setAttribute('aria-valuetext', range.value + '% simulated before');
}
range.hidden = false;
range.addEventListener('input', syncComparison);

syncComparison();

// Reveal content once when it comes into view. The static styles stay readable at all times.
const entrances = new Map();
const runningEntrances = new Set();
function enter(element, from, { duration = 740, delay = 0, to = {} } = {}) {
  const animation = element.animate([from, { ...to, offset: 1 }], {
    duration, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards',
  });
  runningEntrances.add(animation);
  const forget = () => runningEntrances.delete(animation);
  animation.addEventListener('finish', forget, { once: true });
  animation.addEventListener('cancel', forget, { once: true });
}

const reveal = new IntersectionObserver(entries => {
  const stagger = new Map();
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    reveal.unobserve(target);
    const play = entrances.get(target);
    entrances.delete(target);
    if (!motion.matches) continue;
    const index = stagger.get(play) ?? 0;
    play(target, index);
    stagger.set(play, index + 1);
  }
});

function onEnter(selector, play) {
  document.querySelectorAll(selector).forEach(element => {
    entrances.set(element, play);
    reveal.observe(element);
  });
}

// The print flight already reveals the catalogue heading and controls.
onEnter('section:not(#catalogue) .services-section-head h2, .why-copy h2', title => {
  enter(title, { clipPath: 'inset(-12% -6% 100%)', transform: 'translateY(16px)', opacity: .55 },
    { to: { clipPath: 'inset(-12% -6% -18%)' } });
});

onEnter('section:not(#catalogue) .services-section-head p, .why-copy > p', item => {
  enter(item, { transform: 'translateY(12px)', opacity: .6 }, { duration: 640, delay: 70 });
});

onEnter('.services-package', (card, index) => {
  const delay = index * 85;
  enter(card, { transform: 'translateY(30px)', opacity: .55 }, { delay });
  card.querySelectorAll('.package-art > div').forEach((art, i) => {
    enter(art, { transform: 'translateY(18px) scale(.94)', opacity: .7 }, { delay: delay + 80 + i * 55 });
  });
});

onEnter('.services-comparison', photo => {
  enter(photo, { transform: 'translateY(22px)', opacity: .6 }, { duration: 840 });
});

onEnter('.why-prints', prints => {
  [...prints.children].forEach((print, i) => {
    enter(print, { transform: `translate(${i ? 28 : -28}px, 24px)`, opacity: .55 }, { delay: i * 105 });
  });
});

onEnter('.why-copy dl > div', (reason, index) => {
  enter(reason, { transform: 'translateY(16px)', opacity: .65 }, { duration: 650, delay: index * 70 });
});

const footerEntrance = { transform: 'translateY(32px)', opacity: .35 };
onEnter('.contact-cols', columns => {
  [...columns.children].forEach((column, i) => enter(column, footerEntrance, { duration: 900, delay: i * 85 }));
});
onEnter('.contact-name', name => enter(name, footerEntrance, { duration: 900 }));

motion.addEventListener('change', () => {
  if (!motion.matches) runningEntrances.forEach(animation => animation.cancel());
});
