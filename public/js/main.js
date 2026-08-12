// ============================================
// ALDI'S BURGER - Main JavaScript
// ============================================

// === MOBILE MENU ===
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
}

// === CART STATE ===
let cart = JSON.parse(localStorage.getItem('aldis_cart') || '[]');

function saveCart() {
  localStorage.setItem('aldis_cart', JSON.stringify(cart));
  if (window.updateCartBadge) window.updateCartBadge();
}

window.updateCartBadge = function() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const badges = document.querySelectorAll('.cart-count');
  badges.forEach(badge => {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  });
}

function addToCart(id, name, price, image) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, image, qty: 1 });
  }
  saveCart();
  showToast(`<img src="${image}" style="width: 30px; vertical-align: middle; margin-right: 8px;"> ${name} ditambahkan!`);
}

// === TOAST ===
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #FFD600;
    color: #0A0A0A;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 15px;
    padding: 14px 24px;
    border-radius: 8px;
    z-index: 9999;
    box-shadow: 0 8px 30px rgba(0,0,0,0.4);
    animation: slideInRight 0.3s ease;
    max-width: 300px;
    display: flex;
    align-items: center;
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Inject toast animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight { from { opacity: 0; transform: translateX(100%); } to { opacity: 1; transform: translateX(0); } }
  @keyframes slideOutRight { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(100%); } }
`;
document.head.appendChild(style);

// === ORDER PAGE CART ===
function initOrderPage() {
  // Logic here is handled by order.ejs scripts, but let's keep consistency
  const qtyDisplays = document.querySelectorAll('.qty-display');
  
  qtyDisplays.forEach(display => {
    const id = parseInt(display.dataset.id);
    const cartItem = cart.find(i => i.id === id);
    display.textContent = cartItem ? cartItem.qty : 0;
  });

  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const itemId = parseInt(btn.dataset.id);
      const action = btn.dataset.action;
      const name = btn.closest('.menu-list-item')?.dataset.name;
      const price = parseInt(btn.closest('.menu-list-item')?.dataset.price);
      const image = btn.closest('.menu-list-item')?.dataset.image;
      const display = document.querySelector(`.qty-display[data-id="${itemId}"]`);

      let existing = cart.find(i => i.id === itemId);

      if (action === 'add') {
        if (existing) existing.qty += 1;
        else if (name) cart.push({ id: itemId, name, price, image, qty: 1 });
      } else if (action === 'minus') {
        if (existing) {
          existing.qty -= 1;
          if (existing.qty <= 0) cart = cart.filter(i => i.id !== itemId);
        }
      }

      existing = cart.find(i => i.id === itemId);
      if (display) display.textContent = existing ? existing.qty : 0;
      saveCart();
      // If summary update function exists (in order.ejs)
      if (window.renderSummary) window.renderSummary();
    });
  });
}

// === SCROLL ANIMATIONS ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  window.updateCartBadge();
  if (document.querySelector('.qty-btn')) initOrderPage();

  // Add to cart buttons on menu/home
  document.querySelectorAll('.card-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      const name = btn.dataset.name;
      const price = parseInt(btn.dataset.price);
      const image = btn.dataset.image;
      addToCart(id, name, price, image);
    });
  });

  // Form submit - inject items
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      // Logic handled in order.ejs
    });
  }
});
