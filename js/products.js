// ============================================================
// products.js — Product Rendering & Filtering Module
// ============================================================

const Products = (() => {
  let activeFilter = 'all';

  function getFiltered() {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeFilter);
  }

  function render() {
    const grid = document.getElementById('productGrid');
    const filtered = getFiltered();

    grid.innerHTML = filtered.map((p, i) => `
      <div class="product-card" style="animation-delay:${i * 0.07}s" onclick="Modal.open(${p.id})">
        <div class="product-img">
          ${p.emoji}
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <div class="product-cat">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.description}</div>
          <div class="product-footer">
            <span class="product-price">₹${p.price}</span>
            <button class="add-to-cart" onclick="event.stopPropagation(); Cart.add(${p.id})">
              + Add
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function initFilters() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeFilter = tab.dataset.filter;
        render();
      });
    });
  }

  function init() {
    render();
    initFilters();
  }

  return { init, render };
})();
