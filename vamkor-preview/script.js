// Mobile nav toggle
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('siteNav');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

// Year in footer
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Fake newsletter submit
document.querySelectorAll('.newsletter').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const val = input?.value?.trim();
    if (!val) { alert('Please enter your email.'); return; }
    alert('Thanks! We\'ll be in touch.');
    input.value = '';
  });
});

