// "Watch demo": the link scrolls to the video, then starts it. Without
// JavaScript it is still a plain link to the player.
const video = document.querySelector('.demo video');
document.querySelector('[data-play]')?.addEventListener('click', () => {
  video.focus({ preventScroll: true });
  video.play().catch(() => { /* the controls stay available */ });
});

// Screenshot viewer. <dialog> handles Escape, the focus trap and giving the
// focus back to the thumbnail.
const box = document.querySelector('.lightbox');
if (box) {
  const shots = [...document.querySelectorAll('[data-shot]')];
  const image = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  const prev = box.querySelector('.lb-prev');
  const next = box.querySelector('.lb-next');
  let current = 0;

  const show = (i) => {
    current = (i + shots.length) % shots.length;
    image.src = shots[current].href;
    image.alt = shots[current].querySelector('img').alt;
    const text = shots[current].querySelector('span').textContent;
    caption.textContent = shots.length > 1 ? `${text} (${current + 1} / ${shots.length})` : text;
  };

  prev.hidden = next.hidden = shots.length < 2;
  shots.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    video?.pause();
    show(i);
    box.showModal();
  }));
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}
