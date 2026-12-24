import './detail-page.js';
import gsap from 'gsap';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hiring, validate } from './application.mjs';

const $ = selector => document.querySelector(selector);
const header = $('.nav');
const hero = $('.career-hero');
const form = $('#candidate');
const file = $('#resume');
const submit = $('button[type=submit]');
const status = $('#status');
const errors = $('#errors');
const control = key => form.elements.namedItem(key);

function syncHeader() {
  header.classList.toggle('dark', $('#application').getBoundingClientRect().top < header.offsetHeight / 2);
  header.classList.toggle('scrolled', scrollY > 16);
}
addEventListener('scroll', syncHeader, { passive:true });
addEventListener('resize', syncHeader);
syncHeader();

if (hiring) {
  $('#vacancy').textContent = 'Open positions';
  $('#availability').textContent = 'Share a portfolio of your work with our Hyderabad team.';
  $('#apply-title').innerHTML = 'Post your <em>portfolio.</em>';
  $('#optional').hidden = true;
  $('#portfolio').required = true;
}
const links = [...document.querySelectorAll('.role-list a')];
const preview = $('.application-print img');
const defaultPhoto = preview.src;
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const join = $('.join-studio');
const stories = join.querySelector('.join-stories');
const reasons = [...stories.children];
const joinControls = join.querySelector('.join-controls');
const joinCount = join.querySelector('.join-count');
const joinPlay = join.querySelector('.join-play');
let reasonIndex = 0;
let playing = motion.matches;
let inView = false;
let rotation;

function showReason(index) {
  reasonIndex = (index + reasons.length) % reasons.length;
  reasons.forEach((reason, position) => {
    reason.classList.toggle('is-active', position === reasonIndex);
  });
  joinCount.textContent = (reasonIndex + 1) + ' / ' + reasons.length;
  if (motion.matches) reasons[reasonIndex].animate(
    [{ opacity: 0, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }],
    { duration: 300, easing: 'ease-out' }
  );
}

function updateRotation() {
  clearInterval(rotation);
  const active = playing && motion.matches;
  joinPlay.hidden = !motion.matches;
  joinPlay.textContent = active ? 'Pause rotation' : 'Start rotation';
  joinCount.setAttribute('aria-live', active ? 'off' : 'polite');
  const hovering = matchMedia('(hover: hover)').matches && join.matches(':hover');
  if (active && inView && !document.hidden && !hovering) {
    rotation = setInterval(() => showReason(reasonIndex + 1), 6500);
  }
}

stories.classList.add('is-rotating');
joinControls.hidden = false;
showReason(0);
joinControls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  playing = button === joinPlay ? !playing : false;
  updateRotation();
  if (button !== joinPlay) showReason(reasonIndex + Number(button.dataset.joinStep));
});
join.addEventListener('focusin', event => {
  // A pointer click on Pause will toggle playback in the click handler.
  if (join.contains(event.relatedTarget) || !event.target.matches(':focus-visible')) return;
  playing = false;
  updateRotation();
});
join.addEventListener('pointerenter', updateRotation);
join.addEventListener('pointerleave', updateRotation);
document.addEventListener('visibilitychange', updateRotation);
motion.addEventListener('change', () => {
  playing = false;
  for (const reason of reasons) reason.getAnimations().forEach(animation => animation.cancel());
  updateRotation();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updateRotation();
}, { threshold: .25 }).observe(join);

function previewRole() {
  const role = links.find(link => link.querySelector('h3').textContent === $('#role').value);
  const src = role?.querySelector('img').src || defaultPhoto;
  if (src === preview.src) return;
  preview.src = src;
  if (motion.matches) {
    gsap.fromTo('.application-print', { rotation:9, y:24, opacity:.5 },
      { rotation:0, y:0, opacity:1, duration:.7, ease:'expo.out', overwrite:true });
  }
}
$('#role').addEventListener('change', previewRole);
links.forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (form.classList.contains('success')) resetApplication();
    $('#role').value = link.querySelector('h3').textContent;
    $('#role').dispatchEvent(new Event('input', { bubbles:true }));
    previewRole();
  });
});

const messages = {};
function showErrors(next) {
  for (const key of Object.keys(messages)) {
    const input = control(key);
    input.removeAttribute('aria-invalid');
    if (key === 'resume') input.setAttribute('aria-describedby', 'file-types');
    else input.removeAttribute('aria-describedby');
    messages[key].remove();
    delete messages[key];
  }
  errors.replaceChildren();
  errors.hidden = !Object.keys(next).length;
  if (errors.hidden) return;
  errors.textContent = 'Please check the following fields.';
  for (const [key, text] of Object.entries(next)) {
    const input = control(key);
    const message = document.createElement('span');
    message.className = 'field-error';
    message.id = key + '-error';
    message.textContent = text;
    input.setAttribute('aria-invalid','true');
    input.setAttribute('aria-describedby', (key === 'resume' ? 'file-types ' : '') + message.id);
    if (key === 'consent' || key === 'resume') input.parentElement.after(message);
    else input.parentElement.append(message);
    messages[key] = message;
    const link = document.createElement('a');
    link.href = '#' + input.id;
    link.textContent = text;
    errors.append(link);
  }
}
form.noValidate = true;
const fields = form.querySelector('fieldset');
if (location.protocol === 'file:') {
  status.innerHTML = '<a href="http://127.0.0.1:3000/careers/#application">Open the local site to upload your résumé</a>';
} else if (['127.0.0.1', 'localhost'].includes(location.hostname)) {
  fields.disabled = submit.disabled = false;
} else {
  // The draft server is the only configured receiver. Never post applicant data to a static host.
  fields.hidden = submit.hidden = true;
  $('#availability').textContent = hiring ? 'We’re hiring in Hyderabad.' : 'We have no current openings.';
  $('#availability + p').textContent = 'Tell us which role interests you when you contact the studio.';
  $('.roles-copy p').textContent = 'Choose a role to learn about openings.';
  for (const link of document.querySelectorAll('a[href="#application"]:is(.text-link, .detail-link)')) {
    link.firstChild.textContent = 'Check openings ';
  }
  status.innerHTML = 'Online applications are currently closed. <a class="btn btn-solid" href="../contact/?session=general#inquiry">Ask about openings</a>';
}
form.addEventListener('input', event => {
  if (messages[event.target.name]) {
    const remaining = validate(new FormData(form)).errors;
    showErrors(Object.fromEntries(Object.keys(messages).filter(k => remaining[k]).map(k => [k,remaining[k]])));
  }
});

const upload = $('.upload');
const placeholder = $('#filename').textContent;
function displayFile() {
  const selected = file.files[0];
  $('#filename').textContent = selected ? selected.name : placeholder;
  $('#remove-file').hidden = !selected;
  upload.classList.remove('drag');
}
file.addEventListener('change', () => {
  displayFile();
  const issues = validate(new FormData(form)).errors;
  if (issues.resume) {
    file.value = '';
    displayFile();
    showErrors(Object.fromEntries(Object.entries(issues).filter(([key]) => key === 'resume' || messages[key])));
  }
});
file.addEventListener('dragenter', () => upload.classList.add('drag'));
for (const event of ['dragleave','drop']) file.addEventListener(event, () => upload.classList.remove('drag'));
$('#remove-file').addEventListener('click', () => {
  file.value = '';
  displayFile();
  file.focus();
});

function resetApplication() {
  form.classList.remove('success');
  form.querySelector('fieldset').hidden = false;
  submit.hidden = false;
  status.textContent = '';
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const data = new FormData(form);
  const issues = validate(data).errors;
  status.textContent = '';
  showErrors(issues);
  if (!errors.hidden) return errors.focus();
  fields.disabled = submit.disabled = true;
  status.textContent = 'Uploading your résumé…';
  try {
    const response = await fetch(form.action, {method:'POST', body:data, signal:AbortSignal.timeout(30000)});
    const result = await response.json();
    if (result.errors) {
      status.textContent = '';
      showErrors(result.errors);
      return errors.focus();
    }
    if (!response.ok || !result.receipt) throw new Error();
    form.reset();
    displayFile();
    fields.hidden = submit.hidden = true;
    form.classList.add('success');
    status.textContent = 'Thank you. Your application for ' + data.get('role') + ' and your résumé have been saved locally.';
  } catch {
    status.textContent = 'We couldn’t confirm your upload. Your details are still here. Please try again.';
  } finally {
    fields.disabled = submit.disabled = false;
  }
  status.focus();
});

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
const scene = $('.crew-sequence');
const layout = $('.role-layout');
const targets = links.map(link => link.querySelector('.print'));
const places = [...document.querySelectorAll('.fan-place')];

// Smooth the large steps of a desktop wheel. Keep touch, links and form controls native.
media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
  const wheel = new Lenis({ lerp:.14, prevent:node => node.matches?.('select,input') });
  const tick = seconds => wheel.raf(seconds * 1000);
  const interrupt = () => wheel.reset();
  wheel.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  document.addEventListener('pointerdown', interrupt);
  document.addEventListener('keydown', interrupt);
  return () => {
    document.removeEventListener('pointerdown', interrupt);
    document.removeEventListener('keydown', interrupt);
    gsap.ticker.remove(tick);
    wheel.destroy();
  };
});

media.add('(prefers-reduced-motion: no-preference)', () => {
  if (scrollY < 10 && !location.hash) {
    // Use the inner prints for the entrance so the outside can scrub immediately.
    gsap.from('.intro .kicker, .intro b, .intro em, .lede, .actions', {
      y:36, opacity:0, stagger:.075, duration:.95, ease:'expo.out', clearProps:'transform,opacity'
    });
    gsap.from('.fan .print', {
      x:i => i === 4 ? 0 : -places[i].offsetLeft + hero.clientWidth / 2,
      yPercent:105, rotation:i => [24,12,-12,-24,-6][i],
      duration:1.35, delay:.12, stagger:i => [.14,.07,.07,.14,0][i],
      ease:'power4.out', clearProps:'transform'
    });
  }
  gsap.from('.apply-copy > :not(.application-print)', {
    y:40, opacity:0, stagger:.09, duration:.9, ease:'expo.out', clearProps:'transform,opacity',
    scrollTrigger:{trigger:'#application', start:'top 85%', once:true}
  });
  gsap.from('#candidate', {
    y:65, rotation:2, duration:1.1, ease:'expo.out', clearProps:'transform',
    scrollTrigger:{trigger:'#application', start:'top 88%', once:true}
  });
  gsap.to('.paper-edge', {
    scaleY:0, ease:'power2.inOut',
    scrollTrigger:{trigger:'#application', start:'top bottom', end:'top 15%', scrub:true}
  });
  gsap.from('.application-print img', {
    clipPath:'inset(0 0 100% 0)', ease:'none',
    scrollTrigger:{trigger:'#application', start:'top 55%', end:'top 10%', scrub:true}
  });
});

// One viewport of native scrolling turns the fan into the role picker.
// The sticky cover keeps the scroll range and fragment links independent of JS.
media.add('(prefers-reduced-motion: no-preference) and (min-height: 560px)', () => {
  scene.classList.add('in-flight');
  const intro = $('.intro');
  const travel = () => hero.offsetHeight;
  function setStage(progress) {
    scene.classList.toggle('at-cover', progress < .03);
    scene.classList.toggle('assembling', progress < .77);
    intro.inert = progress > .26;
  }
  // Measure stationary wrappers, never the transformed prints themselves.
  function landing(i) {
    const start = places[i].getBoundingClientRect();
    const end = targets[i].getBoundingClientRect();
    const top = end.top - layout.getBoundingClientRect().top + layout.offsetTop;
    return {
      x:end.left + end.width / 2 - start.left - start.width / 2,
      y:top + end.height / 2 - (start.top - hero.getBoundingClientRect().top) - start.height / 2,
      scale:end.width / start.width
    };
  }
  // A stagger only initializes its first target immediately. Hide every
  // caption before the stage moves over the cover, including on a cold load.
  gsap.set('.job-copy', {y:24, opacity:0});
  const transition = gsap.timeline({
    scrollTrigger:{
      trigger:scene, start:'top top', end:() => '+=' + travel(),
      scrub:true, invalidateOnRefresh:true, onUpdate:self => setStage(self.progress),
      onRefresh:self => setStage(self.progress)
    }
  });
  transition
    .fromTo(layout, { y:() => -travel() }, { y:0, ease:'none', duration:1 }, 0)
    .to(intro, { yPercent:-38, autoAlpha:0, duration:.27, ease:'power1.in' }, 0)
    .to('.front', { y:() => travel() * .75, rotation:14, scale:1.14, duration:.5, ease:'power2.in' }, 0)
    .fromTo('.roles-copy', { y:45, autoAlpha:0 }, {y:0, autoAlpha:1, duration:.35, ease:'power2.out' }, .29)
    .to('.job-copy', { y:0, opacity:1, duration:.19, stagger:.023, ease:'power2.out' }, .735);
  places.forEach((place, i) => {
    const delay = i === 0 || i === 3 ? 0 : .075;
    transition.to(place.querySelector('.flying'), {
      x:() => landing(i).x, y:() => landing(i).y,
      scale:() => landing(i).scale, rotation:0,
      duration:.9-delay, ease:'power2.inOut'
    }, delay);
  });
  transition
    .fromTo(targets, {opacity:0}, {opacity:1, duration:.035}, .9)
    .to('.fan', {autoAlpha:0, duration:.05}, .935);
  // A keyboard visitor can go directly from the cover to the live cards.
  function reachRoles() {
    if (scene.classList.contains('assembling')) $('#roles').scrollIntoView({behavior:'instant'});
  }
  layout.addEventListener('focusin',reachRoles);
  return () => {
    layout.removeEventListener('focusin',reachRoles);
    intro.inert = false;
    scene.classList.remove('in-flight','assembling','at-cover');
  };
});
document.fonts.ready.then(() => ScrollTrigger.refresh());
