// Lien actif dans la navigation
const page = document.body.dataset.page;
document.querySelectorAll(`[data-nav="${page}"]`).forEach((a) => {
  a.classList.add('is-active');
  a.setAttribute('aria-current', 'page');
});

// Menu mobile
const toggle = document.querySelector('.header__toggle');
const nav = document.getElementById('nav');

const setOpen = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fermer' : 'Menu';
};
toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));

// Année du pied de page
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
