// Keep the full-size screenshots inert until a gallery is opened.
document.querySelectorAll('.gallery').forEach(dialog => {
  const slides = dialog.querySelector('template').content.querySelectorAll('img');
  const image = dialog.querySelector('figure img');
  const [previous, next] = dialog.querySelectorAll('.gallery-controls button');
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    image.width = slide.width;
    image.height = slide.height;
    image.src = slide.src;
    image.alt = slide.alt;
    dialog.querySelector('figcaption').textContent = slide.alt;
    dialog.querySelector('.gallery-controls span').textContent = (current + 1) + ' / ' + slides.length;
  }

  document.querySelectorAll('[aria-controls="' + dialog.id + '"]').forEach(button => {
    button.addEventListener('click', () => {
      show(Number(button.dataset.slide || 0));
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  dialog.querySelector('.gallery-close').onclick = () => dialog.close();
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') next.click();
    if (event.key === 'ArrowLeft') previous.click();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
