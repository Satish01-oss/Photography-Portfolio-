const gallery = document.querySelector('[data-service-gallery]');

if (gallery) {
  const filters = gallery.querySelector('.gallery-filters');
  const photos = [...gallery.querySelectorAll('[data-photo]')];
  const status = gallery.querySelector('.gallery-status');
  const quote = gallery.querySelector('[data-gallery-quote]');
  const baseQuote = new URL(quote.href);
  const copy = gallery.querySelector('[data-gallery-share]');
  const viewer = gallery.querySelector('dialog');
  const fullPhoto = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const photoStatus = viewer.querySelector('.photo-status');
  const retry = viewer.querySelector('.photo-retry');
  const steps = viewer.querySelectorAll('[data-step]');
  let opener;
  let selection = [];
  let index = 0;
  let pendingImage;
  let galleryLink;
  let quoteText;
  let photoLink;

  function galleryURL() {
    const url = new URL(location.href);
    url.hash = 'gallery';
    return url;
  }

  function showStyle() {
    const url = galleryURL();
    const requested = url.searchParams.get('style');
    const options = [...filters.querySelectorAll('button')];
    const active = options.find(button => button.value === requested) || options[0];
    selection = [];

    for (const photo of photos) {
      photo.hidden = active.value !== 'all' && !photo.dataset.tags.split(' ').includes(active.value);
      if (!photo.hidden) selection.push(photo);
    }
    for (const button of options) button.setAttribute('aria-pressed', String(button === active));
    const count = selection.length;
    status.textContent = count === 1 ? '1 photo' : `${count} photos`;

    const message = new URL(baseQuote);
    const style = active.value === 'all' ? '' : ` I’m interested in the ${active.textContent.trim().toLowerCase()} style.`;
    galleryLink = new URL('#gallery', location.href);
    galleryLink.search = '';
    if (active.value !== 'all') galleryLink.searchParams.set('style', active.value);
    quoteText = baseQuote.searchParams.get('text') + style;
    message.searchParams.set('text', quoteText + ' ' + galleryLink.href);
    quote.href = message;
    if (typeof viewer.showModal !== 'function') return;
    const requestedPhoto = url.searchParams.get('photo');
    const match = selection.findIndex(photo => photo.dataset.photo === requestedPhoto);
    if (match >= 0) {
      opener = selection[match].querySelector('a');
      displayPhoto(match);
    } else if (viewer.open) {
      viewer.close();
    }
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    const url = galleryURL();
    url.searchParams.delete('photo');
    if (button.value === 'all') url.searchParams.delete('style');
    else url.searchParams.set('style', button.value);
    history.pushState(null, '', url);
    showStyle();
  });
  filters.hidden = false;

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(galleryLink.href);
      status.textContent = 'Gallery link copied.';
    } catch {
      status.textContent = 'Copy the gallery link from your address bar.';
    }
  });

  function loadFullSize() {
    const link = selection[index].querySelector('a');
    const original = new Image();
    pendingImage = original;
    retry.hidden = true;
    photoStatus.textContent = '';
    original.src = link.href;
    original.decode().then(() => {
      if (pendingImage === original) fullPhoto.src = original.src;
    }).catch(() => {
      if (pendingImage !== original) return;
      photoStatus.textContent = 'The full image could not load.';
      retry.hidden = false;
    });
  }

  function displayPhoto(position) {
    index = (position + selection.length) % selection.length;
    const photo = selection[index];
    const label = photo.querySelector('span').textContent;
    const thumbnail = photo.querySelector('img');
    fullPhoto.src = thumbnail.currentSrc || thumbnail.src;
    fullPhoto.alt = thumbnail.alt || label;
    caption.textContent = label;
    viewer.querySelector('.photo-count').textContent = (index + 1) + ' / ' + selection.length;
    for (const button of steps) button.hidden = selection.length < 2;
    photoLink = new URL(galleryLink);
    photoLink.searchParams.set('photo', photo.dataset.photo);
    const message = new URL(quote.href);
    message.searchParams.set('text', quoteText + ' I like “' + label + '”. ' + photoLink.href);
    viewer.querySelector('[data-photo-quote]').href = message;
    if (!viewer.open) viewer.showModal();
    loadFullSize();
  }

  function navigate(step) {
    displayPhoto(index + step);
    const url = galleryURL();
    url.searchParams.set('photo', selection[index].dataset.photo);
    history.replaceState(history.state, '', url);
  }

  if (typeof viewer.showModal === 'function') {
    for (const photo of photos) photo.querySelector('a').setAttribute('aria-haspopup', 'dialog');
    gallery.querySelector('.service-gallery-grid').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      const photo = link.closest('[data-photo]');
      const url = galleryURL();
      url.searchParams.set('photo', photo.dataset.photo);
      history.pushState({ photoViewer: true }, '', url);
      displayPhoto(selection.indexOf(photo));
    });
    viewer.addEventListener('close', () => {
      if (viewer.open) return;
      pendingImage = null;
      const url = new URL(location.href);
      if (url.searchParams.has('photo')) {
        url.searchParams.delete('photo');
        if (history.state?.photoViewer) history.back();
        else history.replaceState(history.state, '', url);
      }
      opener?.focus({ preventScroll: true });
    });
    for (const button of steps) {
      button.addEventListener('click', () => navigate(Number(button.dataset.step)));
    }
    viewer.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? -1 : 1);
    });
    let touchStart;
    fullPhoto.addEventListener('touchstart', event => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    fullPhoto.addEventListener('touchend', event => {
      if (!touchStart) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - touchStart.clientX;
      const dy = end.clientY - touchStart.clientY;
      touchStart = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) navigate(dx < 0 ? 1 : -1);
    });
    retry.addEventListener('click', () => {
      viewer.querySelector('[type="submit"]').focus();
      loadFullSize();
    });
    viewer.querySelector('.photo-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(photoLink.href);
        photoStatus.textContent = 'Photo link copied.';
      } catch {
        photoStatus.textContent = 'Copy the photo link from your address bar.';
      }
    });
  }
  addEventListener('popstate', showStyle);
  showStyle();
}
