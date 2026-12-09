document.querySelectorAll('.client-carousel').forEach(carousel => {
  const viewport = carousel.querySelector('.client-scroll-window');
  const controls = carousel.querySelector('.client-scroll-controls');
  const buttons = [...controls.querySelectorAll('button')];

  const update = () => {
    const end = viewport.scrollWidth - viewport.clientWidth;
    controls.hidden = end < 2;
    buttons[0].disabled = viewport.scrollLeft < 2;
    buttons[1].disabled = viewport.scrollLeft > end - 2;
  };

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const step = Math.max(120, Math.floor(viewport.clientWidth * 0.72));
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewport.scrollBy({left: step * Number(button.dataset.scroll), behavior: reduced ? 'instant' : 'smooth'});
    });
  });

  viewport.addEventListener('scroll', update, {passive: true});
  new ResizeObserver(update).observe(viewport);
  update();
});
