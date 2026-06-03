/* ================================================
   TryFirst — slider.js
   Testimonials carousel
================================================ */
(function () {
  'use strict';

  const track    = document.getElementById('sliderTrack');
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn  = document.getElementById('sliderPrev');
  const nextBtn  = document.getElementById('sliderNext');

  if (!track) return;

  const slides = Array.from(track.children);
  const total  = slides.length;
  let   current = 0;
  let   autoTimer = null;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider__dot' + (i === 0 ? ' slider__dot--active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `სლაიდი ${i + 1}`);
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.dataset.index = i;
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    // Wrap around
    current = ((index % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;

    // Update dots
    dotsWrap.querySelectorAll('.slider__dot').forEach((d, i) => {
      const active = i === current;
      d.classList.toggle('slider__dot--active', active);
      d.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Update slide aria
    slides.forEach((s, i) => {
      s.setAttribute('aria-hidden', i !== current ? 'true' : 'false');
    });
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  dotsWrap.addEventListener('click', (e) => {
    const dot = e.target.closest('.slider__dot');
    if (dot) { stopAuto(); goTo(Number(dot.dataset.index)); startAuto(); }
  });

  // Touch/Swipe support
  let startX = 0;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { stopAuto(); goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  }, { passive: true });

  // Keyboard support
  track.parentElement.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { stopAuto(); goTo(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { stopAuto(); goTo(current + 1); startAuto(); }
  });

  // Init
  goTo(0);
  startAuto();

  // Pause on hover
  track.parentElement.addEventListener('mouseenter', stopAuto);
  track.parentElement.addEventListener('mouseleave', startAuto);

})();
