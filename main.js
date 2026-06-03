/* ================================================
   TryFirst — main.js
   Navbar scroll, burger menu, wishlist, misc UX
================================================ */
(function () {
  'use strict';

  // ---------- Navbar scroll ----------
  const navbar    = document.getElementById('navbar');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    navbar.classList.toggle('scrolled', current > 20);
    lastScroll = current;
  }, { passive: true });

  // ---------- Burger menu ----------
  burgerBtn.addEventListener('click', () => {
    const isOpen = burgerBtn.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', isOpen);
    mobileMenu.hidden = !isOpen;
  });

  // Close mobile menu on nav link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burgerBtn.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    });
  });

  // ---------- Active nav link on scroll ----------
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const match = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', match);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-60px 0px -60px 0px' });

  sections.forEach(s => observer.observe(s));

  // ---------- Wishlist toggle ----------
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-card__wishlist');
    if (!btn) return;
    btn.classList.toggle('liked');
  });

  // ---------- Smooth scroll for anchor links ----------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Intersection Observer — reveal animations ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.service-card, .product-card, .testimonial-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.07}s`;
    el.style.animationPlayState = 'paused';
    el.style.animation = `fadeInUp 0.5s ${i * 0.07}s var(--ease-out) both`;
    el.style.animationPlayState = 'paused';
    revealObserver.observe(el);
  });

})();
