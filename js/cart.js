// ============================================================
// cart.js — Shopping Cart Module
// ============================================================

const Cart = (() => {
  let items = JSON.parse(localStorage.getItem('terrasole_cart') || '[]');

  function save() {
    localStorage.setItem('terrasole_cart', JSON.stringify(items));
  }

  function updateCount() {
    const total = items.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = total;
  }

  function add(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
    }
    save();
    updateCount();
    render();
    UI.toast(`${product.emoji} Added to cart!`);
  }

  function remove(productId) {
    items = items.filter(i => i.id !== productId);
    save();
    updateCount();
    render();
  }

  function updateQty(productId, delta) {
    const item = items.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    save();
    updateCount();
    render();
  }

  function getTotal() {
    return items.reduce((s, i) => s + i.price * i.qty, 0);
  }

  function getItems() { return items; }

  function clear() {
    items = [];
    save();
    updateCount();
    render();
  }

  function render() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    updateCount();

    if (items.length === 0) {
      container.innerHTML = `<div class="cart-empty"><span>🛒</span><p>Your cart is empty.<br/>Start shopping!</p></div>`;
      footer.innerHTML = '';
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price} each</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, +1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="Cart.remove(${item.id})">🗑️</button>
      </div>
    `).join('');

    footer.innerHTML = `
      <div class="cart-total">
        <span>Total</span>
        <span>₹${getTotal()}</span>
      </div>
      <a href="#contact" class="btn-primary full-width" onclick="Cart.toggle(); setTimeout(()=>Order.updateSummary(),400)">
        Proceed to Order 🍁
      </a>
    `;

    // Update form summary too
    Order.updateSummary();
  }

  function toggle() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    render();
  }

  // Init
  updateCount();

  return { add, remove, updateQty, getTotal, getItems, clear, render, toggle };
})();
