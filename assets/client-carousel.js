document.querySelectorAll('.client-scroll-window').forEach(viewport => {
  const logos = viewport.querySelector('.client-logo-row');
  const repeat = logos.cloneNode(true);
  repeat.setAttribute('aria-hidden', 'true');

  const track = document.createElement('div');
  track.className = 'client-logo-track';
  track.append(logos, repeat);
  viewport.append(track);
});
