// ============================================================
// app.js — Application Entry Point
// Initializes all modules when DOM is ready
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize products grid
  Products.init();

  // Initialize UI (navbar scroll, menu)
  UI.initNavbar();
  UI.closeMenuOnNav();

  // Init cart display
  Cart.render();

  // Init order form summary
  Order.updateSummary();

  // Setup filter tabs re-render scroll reveal
  const observer = new MutationObserver(() => UI.initScrollReveal());
  const grid = document.getElementById('productGrid');
  if (grid) observer.observe(grid, { childList: true });

  // Initial scroll reveal
  UI.initScrollReveal();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('🍁 TERRASOLE — Website loaded successfully!');
});
