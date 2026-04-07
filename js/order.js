// ============================================================
// order.js — Order Form & Submission Module
// ============================================================

const Order = (() => {
  function updateSummary() {
    const box = document.getElementById('formCartSummary');
    if (!box) return;
    const items = Cart.getItems();

    if (items.length === 0) {
      box.innerHTML = '<p style="color:var(--text-muted)">No items in cart yet. <a href="#products" style="color:var(--accent)">Browse products →</a></p>';
      return;
    }

    const rows = items.map(i => `
      <div style="display:flex;justify-content:space-between;padding:0.25rem 0;border-bottom:1px solid rgba(0,0,0,0.06)">
        <span>${i.emoji} ${i.name} × ${i.qty}</span>
        <strong>₹${i.price * i.qty}</strong>
      </div>
    `).join('');

    box.innerHTML = `
      <h4>🛒 Cart Summary</h4>
      ${rows}
      <div style="display:flex;justify-content:space-between;margin-top:0.75rem;font-weight:700;font-size:1.05rem;">
        <span>Total</span><span style="color:var(--accent)">₹${Cart.getTotal()}</span>
      </div>
    `;
  }

  function submit(e) {
    e.preventDefault();

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const message = document.getElementById('custMessage').value.trim();
    const items = Cart.getItems();

    if (!name || !phone || !address) {
      UI.toast('⚠️ Please fill all required fields!');
      return;
    }

    // Build WhatsApp message
    let waMsg = `🍁 *TERRASOLE ORDER*\n\n`;
    waMsg += `👤 *Name:* ${name}\n`;
    waMsg += `📞 *Phone:* ${phone}\n`;
    if (email) waMsg += `📧 *Email:* ${email}\n`;
    waMsg += `📍 *Address:* ${address}\n\n`;

    if (items.length > 0) {
      waMsg += `*ORDER ITEMS:*\n`;
      items.forEach(i => {
        waMsg += `  ${i.emoji} ${i.name} × ${i.qty} = ₹${i.price * i.qty}\n`;
      });
      waMsg += `\n💰 *Total: ₹${Cart.getTotal()}*\n`;
    } else {
      waMsg += `*Product Interest* (No cart items — please specify in message)\n`;
    }

    if (message) waMsg += `\n📝 *Note:* ${message}`;

    // Open WhatsApp with pre-filled message (replace with your number)
    const waNumber = '919557957501'; // ← Replace with your WhatsApp number
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMsg)}`;

    // Show success
    UI.toast('✅ Order placed! Redirecting to WhatsApp...');

    // Save order log to localStorage
    const orders = JSON.parse(localStorage.getItem('terrasole_orders') || '[]');
    orders.push({
      id: Date.now(),
      date: new Date().toISOString(),
      customer: { name, phone, email, address },
      items,
      total: Cart.getTotal(),
      note: message
    });
    localStorage.setItem('terrasole_orders', JSON.stringify(orders));

    // Reset & redirect
    setTimeout(() => {
      Cart.clear();
      document.getElementById('orderForm').reset();
      updateSummary();
      window.open(waUrl, '_blank');
    }, 1200);
  }

  return { submit, updateSummary };
})();
