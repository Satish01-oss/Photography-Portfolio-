import './detail-page.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const $ = selector => document.querySelector(selector);
const header = $('.nav');
const scene = $('.letter-scene');
const inquiry = $('#inquiry');
const greeting = $('.greeting');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function syncHeader() {
  const edge = header.offsetHeight / 2;
  const start = scene?.classList.contains('turning') ? greeting.offsetHeight * .41 : inquiry?.offsetTop;
  const dark = (scene && scrollY >= start && scene.getBoundingClientRect().bottom > edge)
    || $('#contact').getBoundingClientRect().top <= edge;
  header.classList.toggle('dark', dark);
  header.classList.toggle('scrolled', scrollY > 16);
}
addEventListener('scroll',syncHeader,{passive:true});
addEventListener('resize',syncHeader);
syncHeader();

function setupPolicies() {
  function followPolicy() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches('.policies details')) return;
    target.open = true;
    target.querySelector('summary').focus({preventScroll:true});
    target.scrollIntoView({behavior:'instant'});
  }
  addEventListener('hashchange',followPolicy);
  document.querySelectorAll('.policies details').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open && !reduced.matches) {
        gsap.from(item.querySelector('article'),{y:12, opacity:0, duration:.42, clearProps:'transform,opacity'});
      }
      if (!item.open && location.hash === '#' + item.id) history.replaceState(null,'',location.pathname + location.search);
      ScrollTrigger.refresh();
    });
  });
  document.querySelectorAll('.load-policy').forEach(button => {
    button.hidden = false;
    const article = button.closest('article');
    button.addEventListener('click', () => {
      const existing = article.querySelector('iframe');
      if (existing) existing.remove();
      else {
        const frame = document.createElement('iframe');
        frame.title = 'Full document from Shashiclicks · ' + (article.closest('details')?.querySelector('summary') || $('h1')).innerText;
        frame.referrerPolicy = 'no-referrer';
        frame.src = article.querySelector('.original').href;
        // The studio's published theme hides its content until its loader runs.
        frame.setAttribute('sandbox','allow-scripts');
        article.append(frame);
        frame.scrollIntoView({block:'nearest'});
      }
      button.textContent = existing ? 'Read full document' : 'Close document';
      button.setAttribute('aria-expanded',String(!existing));
      ScrollTrigger.refresh();
    });
  });
  const print = $('.print-document');
  if (print) {
    print.hidden = false;
    print.addEventListener('click',() => window.print());
  }
  followPolicy();
  addEventListener('load', () => {
    if (document.activeElement === document.body) followPolicy();
  }, {once:true});
}

// Nothing leaves the page until the visitor picks a messaging app.
function setupEnquiry() {
  const form = $('#contact-form');
  const review = $('#review');
  const session = form.elements.session;
  const requested = new URLSearchParams(location.search).get('session');
  if (requested && [...session.options].some(option => option.value === requested)) session.value = requested;
  const fields = [...form.querySelectorAll('input,textarea,select')];
  const issues = {
    name:'Enter your full name.', phone:'Enter a mobile number with 7 to 15 digits.',
    email:'Enter a valid email address.', session:'Choose a session or General enquiry.', message:'Tell us a little about your plans.'
  };
  function validate(field) {
    const value = field.value.trim();
    const invalid = !value || !field.validity.valid ||
      (field.name === 'phone' && (!/^\+?[\d ()-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g,'')))) ||
      (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    const label = field.parentElement;
    label.querySelector('.field-error')?.remove();
    field.removeAttribute('aria-describedby');
    field.removeAttribute('aria-invalid');
    if (invalid) {
      const message = document.createElement('span');
      message.className = 'field-error';
      message.id = field.name + '-error';
      message.textContent = issues[field.name];
      label.append(message);
      field.setAttribute('aria-describedby',message.id);
      field.setAttribute('aria-invalid','true');
    }
    return invalid;
  }
  fields.forEach(field => field.addEventListener('input',() => {
    if (field.hasAttribute('aria-invalid')) validate(field);
  }));
  form.noValidate = true;
  form.querySelector('button').disabled = false;
  function changeView(showDraft) {
    form.hidden = showDraft;
    review.hidden = !showDraft;
    ScrollTrigger.refresh();
    const next = showDraft ? review.querySelector('h3') : fields[0];
    next.focus({preventScroll:true});
    next.scrollIntoView({block:'nearest'});
    if (!reduced.matches) gsap.from(showDraft ? review : form,{opacity:0,y:12,duration:.35,clearProps:'transform,opacity'});
  }
  form.addEventListener('submit',event => {
    event.preventDefault();
    const invalid = fields.filter(validate);
    if (invalid.length) {
      ScrollTrigger.refresh();
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const subject = session.selectedOptions[0].text;
    const draft = ['Hello Shashiclicks,', '', subject, data.get('message').trim(), '',
      ...['name','phone','email'].map(key => data.get(key).trim())].join('\n');
    $('#draft').textContent = draft;
    $('#send-chat').href = 'https://wa.me/917032857077?text=' + encodeURIComponent(draft);
    $('#send-mail').href = 'mailto:contact@shashiclicks.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft);
    changeView(true);
  });
  $('#edit').addEventListener('click',() => changeView(false));
}

function setupVisit() {
  const copy = $('#copy-address');
  copy.hidden = false;
  copy.addEventListener('click',async () => {
    const address = $('#visit address');
    try {
      await navigator.clipboard.writeText(address.innerText.replaceAll('\n',' '));
      $('#copy-status').textContent = 'Address copied.';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(address);
      $('#copy-status').textContent = 'Address selected. Use Copy to save it.';
    }
  });
  const toggle = $('#map-toggle');
  const map = $('#map');
  toggle.hidden = false;
  toggle.addEventListener('click',() => {
    if (map.hidden) {
      const frame = document.createElement('iframe');
      frame.title = 'Shashiclicks studio in Madinaguda, Hyderabad';
      frame.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d237.83855141747748!2d78.34981731564231!3d17.487604974835936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9286d0d1d803%3A0xbc34c24017c90318!2sShashiclicks!5e0!3m2!1sen!2sin!4v1712240141091!5m2!1sen!2sin';
      frame.allowFullscreen = true;
      map.append(frame);
    } else map.replaceChildren();
    map.hidden = !map.hidden;
    toggle.textContent = map.hidden ? 'Load Google Map' : 'Close map';
    toggle.setAttribute('aria-expanded',String(!map.hidden));
  });
}

function setupMotion() {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
    const wheel = new Lenis({lerp:.14, prevent:el => el.matches?.('textarea,input,select,iframe')});
    const tick = t => wheel.raf(t * 1000);
    const stop = () => wheel.reset();
    gsap.ticker.add(tick);
    wheel.on('scroll',ScrollTrigger.update);
    document.addEventListener('pointerdown',stop);
    document.addEventListener('keydown',stop);
    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener('pointerdown',stop);
      document.removeEventListener('keydown',stop);
      wheel.destroy();
    };
  });
  media.add('(prefers-reduced-motion: no-preference)', () => {
    if (scrollY < 10 && !location.hash) {
      gsap.from('.hello > *, .quick-links',{y:32,opacity:0,stagger:.08,duration:.95,ease:'expo.out',clearProps:'transform,opacity'});
      gsap.from('.envelope',{yPercent:40,rotation:9,opacity:0,duration:1.1,ease:'power4.out',clearProps:'transform,opacity'});
      gsap.from('.postcard img,.little-print img',{scale:1.12,duration:1.4,ease:'power3.out',clearProps:'transform'});
      gsap.from('.seal',{scale:.4,opacity:0,delay:.55,duration:.75,ease:'back.out(1.7)',clearProps:'transform,opacity'});
    }
    gsap.from('.map-panel',{clipPath:'inset(12% 20% round 45%)',ease:'none',
      scrollTrigger:{trigger:'.map-panel',start:'top 96%',end:'top 55%',scrub:true}});
    gsap.from('.visit-copy > *',{y:28,stagger:.07,duration:.9,ease:'expo.out',clearProps:'transform',
      scrollTrigger:{trigger:'#visit',start:'top 85%',once:true}});
    gsap.from('.policies summary',{y:24,stagger:.08,duration:.9,ease:'expo.out',clearProps:'transform',
      scrollTrigger:{trigger:'#legal',start:'top 85%',once:true}});
  });

  // The surface stays pinned for the length of the opening. Its paper front
  // turns edge-on before the form rotates into view on the same side.
  media.add('(prefers-reduced-motion: no-preference) and (min-height:560px)', () => {
    scene.classList.add('turning');
    const height = () => greeting.offsetHeight;
    function update(progress) {
      scene.classList.toggle('ready',progress >= .83);
      greeting.inert = progress > .34;
      syncHeader();
    }
    const flip = gsap.timeline({
      defaults:{ease:'power2.inOut'},
      scrollTrigger:{trigger:scene,start:'top top',end:() => '+=' + height(),scrub:true,
        invalidateOnRefresh:true,onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)}
    });
    flip
      .fromTo('.inquiry-layout',{y:()=>-height()},{y:0,duration:1,ease:'none'},0)
      .to('.hello,.quick-links',{y:-60,autoAlpha:0,duration:.32},0)
      .to('.seal',{scale:.72,duration:.18},0)
      .to('.mail-back,.pocket,.seal',{y:()=>height()*.99,rotation:12,duration:.44,ease:'power2.in'},.04)
      .to('.little-print',{xPercent:-16,yPercent:165,rotation:-16,autoAlpha:0,duration:.39},.07)
      .to('.postcard',{yPercent:-8,rotation:6,scale:1.08,duration:.23},0)
      .to('.postcard',{yPercent:()=>matchMedia('(max-width: 760px), (max-aspect-ratio:4/5)').matches ? -16 : 32, xPercent:-8, duration:.21},.23)
      .to('.ink-wash',{clipPath:'circle(135% at 72% 55%)',duration:.4},.12)
      .to('.postcard',{rotationY:90,scale:1.21,autoAlpha:0,duration:.14,ease:'power2.in'},.38)
      .fromTo('.note',{rotationY:-86,opacity:0,scale:.76},{rotationY:0,opacity:1,scale:1,duration:.43,ease:'power3.out'},.51)
      .fromTo('.write-copy',{y:40,opacity:0},{y:0,opacity:1,duration:.37,ease:'power2.out'},.43);
    function showForm() {
      if (!scene.classList.contains('ready')) inquiry.scrollIntoView({behavior:'instant'});
    }
    inquiry.addEventListener('focusin',showForm);
    return () => {
      inquiry.removeEventListener('focusin',showForm);
      scene.classList.remove('turning','ready');
      greeting.inert = false;
      syncHeader();
    };
  });
}
if (scene) {
  setupEnquiry();
  setupVisit();
  setupMotion();
}
setupPolicies();
document.fonts.ready.then(() => ScrollTrigger.refresh());
