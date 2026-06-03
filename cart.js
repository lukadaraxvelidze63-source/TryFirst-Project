/* ================================================
   TryFirst — cart.js
   Cart state management & drawer UI
================================================ */

(function () {
  'use strict';

  // ---------- State ----------
  const state = {
    items: [],
  };

  // ---------- DOM refs ----------
  const cartBtn     = document.getElementById('cartBtn');
  const cartBadge   = document.getElementById('cartBadge');
  const cartDrawer  = document.getElementById('cartDrawer');
  const cartClose   = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartItems   = document.getElementById('cartItems');
  const cartTotal   = document.getElementById('cartTotal');

  // Emoji map for product IDs
  const emojiMap = { 1: '🧥', 2: '🪑', 3: '⌚', 4: '👜', 5: '👟', 6: '💡' };

  // ---------- Cart Open/Close ----------
  function openCart() {
    cartDrawer.hidden = false;
    requestAnimationFrame(() => {
      cartDrawer.classList.add('open');
      cartOverlay.classList.add('visible');
    });
    cartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('visible');
    cartBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { cartDrawer.hidden = true; }, 400);
  }

  cartBtn.addEventListener('click', () => {
    const isOpen = cartDrawer.classList.contains('open');
    isOpen ? closeCart() : openCart();
  });

  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer.classList.contains('open')) closeCart();
  });

  // ---------- Add to Cart ----------
  function addItem(id, name, price) {
    const existing = state.items.find(item => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.items.push({ id, name, price, qty: 1 });
    }
    renderCart();
    updateBadge();
    showToast(`✅ ${name} კალათაში დაემატა`);
  }

  // ---------- Remove from Cart ----------
  function removeItem(id) {
    state.items = state.items.filter(item => item.id !== id);
    renderCart();
    updateBadge();
  }

  // ---------- Render Cart ----------
  function renderCart() {
    cartItems.innerHTML = '';

    if (state.items.length === 0) {
      cartItems.innerHTML = `
        <li class="cart-empty" role="listitem">
          <span class="cart-empty-icon" aria-hidden="true">🛒</span>
          კალათა ცარიელია
        </li>`;
      cartTotal.textContent = '₾ 0';
      return;
    }

    state.items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.setAttribute('role', 'listitem');
      li.innerHTML = `
        <div class="cart-item__emoji" aria-hidden="true">${emojiMap[item.id] || '📦'}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${escapeHtml(item.name)}</div>
          <div class="cart-item__price">₾ ${(item.price * item.qty).toLocaleString()} × ${item.qty}</div>
        </div>
        <button class="cart-item__remove" data-remove="${item.id}" aria-label="${escapeHtml(item.name)} წაშლა">✕</button>
      `;
      cartItems.appendChild(li);
    });

    // Remove button listeners
    cartItems.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => removeItem(Number(btn.dataset.remove)));
    });

    const total = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartTotal.textContent = `₾ ${total.toLocaleString()}`;
  }

  // ---------- Badge ----------
  function updateBadge() {
    const total = state.items.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = total;
    cartBtn.setAttribute('aria-label', `კალათა, ${total} პროდუქტი`);

    // Bump animation
    cartBadge.classList.remove('bump');
    void cartBadge.offsetWidth; // reflow
    cartBadge.classList.add('bump');
    setTimeout(() => cartBadge.classList.remove('bump'), 300);
  }

  // ---------- Delegate Add-to-Cart clicks ----------
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn--add-cart');
    if (!btn) return;

    const id    = Number(btn.dataset.id);
    const name  = btn.dataset.name;
    const price = Number(btn.dataset.price);

    addItem(id, name, price);

    // Button feedback
    btn.classList.add('added');
    const prev = btn.textContent;
    btn.textContent = '✓ დამატებულია';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = prev;
    }, 1600);
  });

  // ---------- Toast ----------
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // Initial render
  renderCart();

})();
