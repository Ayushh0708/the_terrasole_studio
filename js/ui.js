// ============================================================
// ui.js — UI Utility Functions (toast, navbar, menu, scroll)
// ============================================================

const UI = (() => {
  let toastTimer;

  function toast(message, duration = 2800) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  function toggleMenu() {
    const links = document.getElementById('navLinks');
    links.classList.toggle('open');
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  function initScrollReveal() {
    // Animate elements as they enter viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card').forEach(el => {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });
  }

  function closeMenuOnNav() {
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
      });
    });
  }

  return { toast, toggleMenu, initNavbar, initScrollReveal, closeMenuOnNav };
})();
