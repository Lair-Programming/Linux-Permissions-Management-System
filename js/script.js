/* MIDORI – Japanese Matcha House | script.js (vanilla JS, no dependencies) */
document.documentElement.classList.add('js');

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Missing images: hide a broken <img> so the green placeholder shows ---------- */
$$('img').forEach(img => {
    const hide = () => img.remove();
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide();
});

/* ---------- Mobile navigation toggle ---------- */
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
}
navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
// Close the menu after tapping a link (smooth scrolling itself is handled by CSS)
$$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Menu category filter ---------- */
const chips = $$('.chip');
const groups = $$('.group');
chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('active', c === chip));
    const f = chip.dataset.filter;
    groups.forEach(g => { g.hidden = f !== 'all' && g.dataset.category !== f; });
}));

/* ---------- Toast + interactive "Order Now" buttons (no real ordering) ---------- */
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
$$('.order').forEach(btn => btn.addEventListener('click', () => {
    showToast(`${btn.dataset.item}: online ordering isn't available yet. Please order in the shop.`);
}));

/* ---------- Contact form validation (front end only, nothing is sent) ---------- */
const form = $('#contactForm');
const status = $('#formStatus');
const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address, like name@example.com.',
    message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
};
function validateField(id) {
    const input = $('#' + id);
    const result = rules[id](input.value);
    const ok = result === true;
    input.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', !ok);
    $(`.err[data-for="${id}"]`).textContent = ok ? '' : result;
    return ok;
}
Object.keys(rules).forEach(id => $('#' + id).addEventListener('blur', () => validateField(id)));
form.addEventListener('submit', e => {
    e.preventDefault();
    const allOk = Object.keys(rules).map(validateField).every(Boolean);
    if (allOk) {
        status.textContent = 'Thank you! This is a demo form, so your message was not sent.';
        form.reset();
    } else {
        status.textContent = '';
        $('.invalid', form).focus();
    }
});

/* ---------- Scroll-to-top button ---------- */
const toTop = $('#toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Subtle scroll reveal ---------- */
const revealEls = $$('.reveal');
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('in'));
}