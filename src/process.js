import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Each illustration is complete at rest. Animate its individual paper layers into place.
function sceneMotion(scene) {
  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: .78 } });
  const enter = (selector, vars, at = 0) => {
    const parts = scene.querySelectorAll(selector);
    if (parts.length) timeline.from(parts, { immediateRender: true, ...vars }, at);
  };
  const center = '50% 50%';
  enter('.trace', { clipPath: 'inset(0 100% 0 0)', duration: 1.15 });
  enter('.prop', { y: 35, scale: .91, transformOrigin: center });
  enter('.print', { x: -58, y: 24, rotation: -16, transformOrigin: center }, .05);
  enter('.detail', { scale: .05, opacity: 0, transformOrigin: center, ease: 'back.out(1.9)', duration: .55 }, .34);
  enter('.sparkles', { opacity: 0, scale: .8, rotation: 8, transformOrigin: center }, .32);

  const receiver = scene.querySelector('.receiver');
  if (receiver) {
    timeline.from(receiver, { y: -42, rotation: -9, transformOrigin: center, duration: .48, ease: 'back.out(2)' }, 0)
      .to(receiver, { y: -9, rotation: 4, duration: .095, repeat: 5, yoyo: true, ease: 'sine.inOut' }, .46);
    enter('.sound', { scale: .6, transformOrigin: center, opacity: 0, repeat: 4, yoyo: true, duration: .14 }, .33);
  }
  enter('.fan', { x: i => (1 - i) * 112, y: 60, rotation: i => (1 - i) * 19, transformOrigin: center, stagger: .09, duration: 1 }, .08);
  enter('.clock', { x: 65, rotation: 64, transformOrigin: center }, .14);
  enter('.minute', { rotation: -200, svgOrigin: '0 0', duration: 1.2 }, .16);
  enter('.dress', { rotation: -16, svgOrigin: '0 0', ease: 'elastic.out(1,.48)', duration: 1.4 });
  enter('.swatch', { rotation: i => 60 - i * 20, svgOrigin: '0 0', stagger: .06 }, .21);
  enter('.snapshot', { x: -145, y: 16, scale: .15, opacity: 0, rotation: -17, transformOrigin: center }, .37);
  enter('.glint', { scale: 0, rotation: -100, svgOrigin: '0 0' }, .36);
  const light = scene.querySelector('.shutter-light');
  if (light) timeline.to(light, { opacity: .85, duration: .12, repeat: 1, yoyo: true }, .31);
  enter('.exposure', { opacity: .68, duration: 1 }, .19);
  enter('.slider', { x: i => i === 1 ? 43 : -39, stagger: .09, duration: .72 }, .25);
  enter('.cloud', { y: -24, opacity: 0 }, .06);
  enter('.download', { y: -46, opacity: 0, ease: 'back.out(2)' }, .32);
  return timeline;
}

export function setupProcess(lenis) {
  const section = document.querySelector('#process');
  const stage = section.querySelector('.process-stage');
  const steps = [...section.querySelectorAll('li')];
  const scenes = steps.map(step => step.querySelector('.process-scene'));
  const [previous, next] = section.querySelectorAll('.process-controls button');
  const count = section.querySelector('.process-controls b');
  const status = section.querySelector('[role="status"]');
  const media = gsap.matchMedia();
  let replayFirst;

  media.add({
    motion: '(prefers-reduced-motion: no-preference)',
    wide: '(min-width: 900px) and (min-height: 660px)',
  }, ({ conditions: { motion, wide } }) => {
    if (!motion) return;

    const draws = scenes.map(sceneMotion);
    let active = -1;
    replayFirst = () => { if (active === 0) draws[0].restart(); };
    if (wide) {
      stage.append(...scenes);
      section.classList.add('has-stage');
      gsap.set(scenes, { autoAlpha: 0 });
    }

    function show(index) {
      if (index === active) return;
      if (active >= 0) steps[active].classList.remove('is-current');
      steps[index].classList.add('is-current');
      if (wide) {
        const direction = index > active ? 1 : -1;
        if (active >= 0) {
          draws[active].pause();
          gsap.to(scenes[active], { autoAlpha: 0, y: -direction * 24, duration: .23, overwrite: true });
        }
        gsap.fromTo(scenes[index], { autoAlpha: 0, y: direction * 32 },
          { autoAlpha: 1, y: 0, duration: .48, ease: 'power2.out', overwrite: true });
        draws[index].restart();
        count.textContent = String(index + 1).padStart(2, '0');
        previous.setAttribute('aria-disabled', index === 0);
        next.setAttribute('aria-disabled', index === steps.length - 1);
      }
      active = index;
    }

    // Browsing with the controls moves the same list that drives the animation.
    function browse(event) {
      const index = active + (event.currentTarget === next ? 1 : -1);
      if (!steps[index]) return;
      const top = steps[index].getBoundingClientRect().top + scrollY;
      const y = top - (index === 0 ? Math.max(90, innerHeight * .12) : Math.min(innerHeight * .29, 300));
      if (lenis) lenis.scrollTo(y, { duration: .65 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
      status.textContent = steps[index].innerText;
    }

    if (wide) {
      previous.addEventListener('click', browse);
      next.addEventListener('click', browse);
    } else {
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step, start: 'top 76%',
          animation: draws[i], toggleActions: 'play none none reset',
        });
      });
    }

    // Recalculate the stops after gallery filters, font loads or a resize.
    // A single scroll position picks the scene even when several steps are skipped.
    const threshold = () => wide ? Math.min(innerHeight * .38, 410) : innerHeight * .58;
    let stops = [];
    const fills = [];
    function sync(trigger) {
      if (!stops.length) return;
      const y = trigger.scroll() + threshold();
      const nextStop = stops.findIndex(top => top > y);
      const index = nextStop < 0 ? steps.length - 1 : Math.max(0, nextStop - 1);
      if (trigger.progress > 0 || active >= 0) show(index);
      for (let i = 0; i < stops.length - 1; i++) {
        const fill = gsap.utils.clamp(0, 1, (y - stops[i]) / (stops[i + 1] - stops[i]));
        if (fill === fills[i]) continue;
        steps[i].style.setProperty('--fill', fill);
        fills[i] = fill;
      }
    }
    ScrollTrigger.create({
      trigger: steps[0], start: 'top 65%',
      endTrigger: steps[steps.length - 1], end: 'bottom top',
      onRefresh: trigger => {
        const top = steps[0].getBoundingClientRect().top + trigger.scroll();
        stops = steps.map(step => top + step.offsetTop);
        sync(trigger);
      },
      onUpdate: sync,
      onEnter: () => { if (wide) replayFirst(); },
    });

    return () => {
      replayFirst = null;
      previous.removeEventListener('click', browse);
      next.removeEventListener('click', browse);
      section.classList.remove('has-stage');
      steps.forEach((step, i) => {
        step.classList.remove('is-current');
        step.style.removeProperty('--fill');
        if (wide) {
          gsap.killTweensOf(scenes[i]);
          scenes[i].removeAttribute('style');
          step.querySelector('.process-copy').before(scenes[i]);
        }
      });
    };
  });

  // A direct link can land here while the opening iris still covers the page.
  return () => { if (location.hash === '#process') replayFirst?.(); };
}
