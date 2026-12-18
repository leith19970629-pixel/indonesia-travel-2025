/* Make flight carousel dots clickable */
document.addEventListener('travel-data-ready', () => {
  setTimeout(() => {
    const dots = document.getElementById('flight-dots');
    if (!dots) return;
    dots.addEventListener('click', (event) => {
      const dot = event.target.closest('.carousel-dot');
      if (!dot) return;
      const idx = [...dots.children].indexOf(dot);
      if (idx < 0) return;
      const cards = document.querySelectorAll('#flight-carousel .flight-card');
      if (cards[idx]) {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }, 1000);
});