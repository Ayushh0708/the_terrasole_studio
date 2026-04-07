// ============================================================
// modal.js — Product Detail Modal Module
// ============================================================

const Modal = (() => {
  function open(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <button class="modal-close-btn" onclick="Modal.close()">✕ Close</button>
      <div class="modal-img">${product.emoji}</div>
      <div class="product-cat">${product.category}</div>
      <div class="modal-title">${product.name}</div>
      <div class="modal-price">₹${product.price}</div>
      <div class="modal-desc">${product.description}</div>
      ${product.details ? `
        <ul style="margin-bottom:1.5rem; padding-left:1.2rem;">
          ${product.details.map(d => `<li style="color:var(--text-muted); margin-bottom:0.4rem; font-size:0.9rem;">✔ ${d}</li>`).join('')}
        </ul>
      ` : ''}
      <div class="modal-actions">
        <button class="btn-primary" onclick="Cart.add(${product.id}); Modal.close()">
          🛒 Add to Cart
        </button>
        <a href="#contact" class="btn-outline" onclick="Modal.close()">
          📩 Order Directly
        </a>
      </div>
    `;

    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('productModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.getElementById('productModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  return { open, close };
})();
