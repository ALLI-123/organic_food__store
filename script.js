// Mobile nav toggle
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('open'));

// Newsletter stub
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value.trim();
    if (!email) return alert('Please enter your email.');
    alert('Thanks for subscribing to GreenHarvest 🌿');
    newsletterForm.reset();
  });
}

// Contact form stub
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = data.get('name'), email = data.get('email'), message = data.get('message');
    if (!name || !email || !message) return alert('Please fill all fields.');
    alert('Thank you for contacting GreenHarvest. We’ll reply within 24 hours.');
    contactForm.reset();
  });
}

// Shop filter
const filterButtons = document.querySelectorAll('[data-filter]');
const items = document.querySelectorAll('[data-category]');
if (filterButtons.length && items.length) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      items.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.category === cat) ? 'block' : 'none';
      });
    });
  });
}

// Simple cart stub
const cartList = document.querySelector('.cart-list');
const cartTotalEl = document.getElementById('cart-total');
let cartTotal = 0;

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    cartTotal += price;
    if (cartList) {
      const li = document.createElement('li');
      li.textContent = `${name} — ₦${price.toLocaleString()}`;
      cartList.appendChild(li);
    }
    if (cartTotalEl) cartTotalEl.textContent = cartTotal.toLocaleString();
  });
});
