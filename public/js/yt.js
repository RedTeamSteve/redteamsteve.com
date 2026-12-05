// Swaps the YouTube thumbnail for the real player (privacy-enhanced domain) on click.
document.querySelectorAll('.yt').forEach((el) => {
  const btn = el.querySelector('.yt-play');
  if (!btn || el.dataset.ready) return;
  el.dataset.ready = '1';
  btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(el.dataset.yt)}?autoplay=1&rel=0`;
    f.title = el.dataset.title || 'YouTube video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    el.replaceChildren(f);
  }, { once: true });
});
