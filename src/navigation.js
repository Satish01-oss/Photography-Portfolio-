// The same set of destinations serves both header layouts.
export function setupNavigation(header) {
  const menu = header.querySelector('.nav-menu');
  const pages = header.querySelector('#nav-pages');
  const compact = matchMedia('(max-width: 1100px)');
  const expanded = () => menu.getAttribute('aria-expanded') === 'true';

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    if (open) pages.scrollTop = 0;
  }

  function close() {
    const topic = pages.querySelector('details[open]');
    if (topic) topic.open = false;
    if (expanded()) setMenu(false);
  }

  menu.addEventListener('click', () => expanded() ? close() : setMenu(true));
  header.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });

  // Escape closes the innermost disclosure before closing the phone menu.
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const topic = pages.querySelector('details[open]');
    if (topic) {
      topic.open = false;
      topic.querySelector('summary').focus();
    } else if (expanded()) {
      close();
      menu.focus();
    }
  });

  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) return close();
    // Let the grouped details switch on click. Collapsing a row on touch focus
    // would move the next target before the click lands.
    if (compact.matches && pages.contains(event.target)) return;
    const topic = pages.querySelector('details[open]');
    if (topic && !topic.contains(event.target)) topic.open = false;
  });
  compact.addEventListener('change', () => {
    const hadFocus = header.contains(document.activeElement);
    close();
    if (hadFocus && !document.activeElement.getClientRects().length) {
      (compact.matches ? menu : pages.querySelector('[aria-current]')).focus();
    }
  });
}
