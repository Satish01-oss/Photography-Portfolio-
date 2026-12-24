const lerp = (a, b, t) => a + (b - a) * t;

function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// A temporary layer lets the four prints travel across both section boundaries.
// The real images keep their layout, crops and accessible descriptions throughout.
export function setupPrintFlight(hero, deck, motion, onReadyChange, resetDeck) {
  const layer = document.createElement('div');
  layer.className = 'print-flight';
  layer.setAttribute('aria-hidden', 'true');
  const prints = [...hero.querySelectorAll('.print')].map(source => {
    const card = deck.querySelector('#' + source.dataset.service);
    const original = source.querySelector('img');
    const photo = new Image();
    photo.alt = '';
    layer.append(photo);
    return { source, original, card, photo, frame: card.querySelector('.service-image') };
  });
  // The prints are in corner order in the hero and in service order in the row.
  const lanes = [-.5, .5, -1.5, 1.5];
  const homeCard = deck.querySelector('.active');
  const section = deck.closest('section');
  let frameRequest = 0;
  let interrupted = false;
  let imagesReady = false;
  let ready = true;

  // Reuse the responsive hero images already chosen by the browser. The live
  // hero and cards remain visible until the moving copies can actually paint.
  Promise.all(prints.map(async ({ original, photo }) => {
    await original.decode();
    photo.src = original.currentSrc || original.src;
    await photo.decode();
  })).then(() => {
    imagesReady = true;
    update();
  }).catch(() => {
    // A failed media request should never hide the underlying catalogue.
  });

  function setReady(next) {
    if (ready === next) return;
    ready = next;
    deck.classList.toggle('awaiting-prints', !ready);
    onReadyChange(ready);
  }

  function resetLayer() {
    if (!layer.isConnected) return;
    layer.remove();
    hero.classList.remove('flying', 'copy-gone');
    hero.style.removeProperty('--copy-shift');
    hero.style.removeProperty('--copy-opacity');
    section.style.removeProperty('--heading-reveal');
    section.classList.remove('heading-pending');
  }

  function render() {
    frameRequest = 0;
    const bounds = hero.getBoundingClientRect();
    if (bounds.top >= 0) {
      interrupted = false;
      if (!homeCard.classList.contains('active') && !section.matches(':focus-within')) resetDeck();
    }
    // The Explore link stops at the catalogue's scroll margin. Make the
    // handoff finish by that point, even in a short landscape viewport.
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const anchorDistance = Math.max(1, bounds.height - margin - padding - 1);
    const travelDistance = Math.min(bounds.height, anchorDistance / .9);
    const progress = -bounds.top / travelDistance;
    if (!imagesReady && progress > .12) interrupted = true;
    const enabled = imagesReady && motion.matches && !interrupted && homeCard.classList.contains('active');
    if (!enabled || progress >= .9 || progress <= 0) {
      resetLayer();
      setReady(!enabled || progress >= .9);
      return;
    }

    const gather = ease(progress / .515);
    const fit = ease((progress - .515) / .35);
    const width = bounds.width;
    const height = Math.min(innerHeight, bounds.height);
    const rowWidth = Math.min(width, 1680);
    const gap = rowWidth * .23;
    const compact = width <= 650 || width / height <= .9;
    const printWidth = compact ? Math.min(width * .39, height * .25) : Math.min(rowWidth * .198, height * .32);
    const moveIn = compact ? ease((progress - .12) / .395) : ease((progress - .26) / .255);

    // Read every rect before writing styles. Use the live frames so a resize or
    // late font load during the gesture can't leave prints between two cards.
    const positions = prints.map(({ source, frame, card }, index) => {
      const origin = source.getBoundingClientRect();
      const target = frame.getBoundingClientRect();
      const style = getComputedStyle(source);
      const angle = parseFloat(style.getPropertyValue('--angle'));
      const padding = parseFloat(style.paddingLeft);
      const opacity = parseFloat(getComputedStyle(card).opacity);
      const x = origin.left + origin.width / 2;
      const y = origin.top - bounds.top + origin.height / 2;
      // Keep the left and right pairs in their own lanes until the final pivot.
      const lane = lanes[index];
      const outer = Math.abs(lane) > 1;
      const rowX = width / 2 + (compact ? Math.sign(lane) * width * .223 : lane * gap);
      const rowY = compact
        ? height * .405 + (outer ? 1 : -1) * printWidth * .46
        : height * (outer ? .49 : .45);
      const travel = outer ? gather : moveIn;
      const lift = compact ? 0 : Math.sin(gather * Math.PI) * .05 * height;
      const w = lerp(lerp(source.offsetWidth, printWidth, gather), target.width, fit);
      const h = lerp(lerp(source.offsetHeight, printWidth * .78, gather), target.height, fit);
      return {
        w, h,
        x: lerp(lerp(x, rowX, travel), target.left + target.width / 2, fit),
        y: lerp(lerp(y, rowY, travel) - lift, target.top + target.height / 2, fit),
        angle: angle * (1 - .55 * gather) * (1 - fit),
        border: padding * (1 - fit),
        opacity: lerp(1, opacity, fit),
        crop: getComputedStyle(frame.querySelector('img')).objectPosition,
      };
    });

    if (!layer.isConnected) {
      document.body.append(layer);
      hero.classList.add('flying');
    }
    setReady(false);
    const shift = compact ? -bounds.top * .91 : -ease(progress / .48) * height * .61;
    hero.classList.toggle('copy-gone', compact && progress >= .19);
    hero.style.setProperty('--copy-shift', shift + 'px');
    hero.style.setProperty('--copy-opacity', compact ? 1 - ease(progress / .19) : 1);
    section.style.setProperty('--heading-reveal', ease((progress - .715) / .15));
    section.classList.toggle('heading-pending', progress < .715);
    positions.forEach(({ x, y, w, h, angle, border, opacity, crop }, i) => {
      const { style } = prints[i].photo;
      style.width = w + 'px';
      style.height = h + 'px';
      style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${angle}deg)`;
      style.borderWidth = border + 'px';
      style.borderRadius = 12 * fit + 'px';
      style.objectPosition = crop;
      style.opacity = opacity;
      style.boxShadow = `0 12px 26px rgb(23 34 42 / ${.18 * (1 - fit)})`;
    });
  }

  function update() {
    if (!frameRequest) frameRequest = requestAnimationFrame(render);
  }

  function finish() {
    interrupted = true;
    resetLayer();
    setReady(true);
  }

  // A vertical swipe can start over a card while the prints are travelling.
  // Only a deliberate activation should complete the transition early.
  section.addEventListener('click', finish, { capture: true });
  section.addEventListener('focusin', finish);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  motion.addEventListener('change', update);
  const observer = new ResizeObserver(update);
  observer.observe(hero);
  observer.observe(deck);
  render();
  return finish;
}
