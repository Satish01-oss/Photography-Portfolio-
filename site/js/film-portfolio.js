for (const player of document.querySelectorAll('.film-player')) {
  const video = player.querySelector('video');
  player.addEventListener('toggle', () => {
    if (player.open) {
      video.src = video.dataset.filmSrc;
    } else {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  });
}
