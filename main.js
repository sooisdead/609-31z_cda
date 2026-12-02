const menu = document.querySelector('.header__menu');
const menuButton = document.querySelector('.header__toggle');
const narrowScreen = window.matchMedia('(max-width: 960px)');

function setMenu(open) {
  menu.hidden = narrowScreen.matches && !open;
  menuButton.hidden = !narrowScreen.matches;
  menuButton.setAttribute('aria-expanded', String(open));
}

setMenu(false);
narrowScreen.addEventListener('change', () => setMenu(false));
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});
menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && narrowScreen.matches) {
    setMenu(false);
    const target = document.querySelector(link.hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
});
document.querySelector('.header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const slides = [
  ['Lessons and insights', 'from 8 years', 'Where to grow your business as a photographer: site or social media?'],
  ['Manage your community', 'in one place', 'Automate membership renewals and payments for your organisation.'],
  ['Build relationships', 'as you grow', 'Give your members a simpler way to sign up and stay involved.'],
];
const pagination = document.querySelector('.hero__pagination');
const dots = Array.from(pagination.querySelectorAll('button'));
const heroTitle = document.querySelector('.hero__title');
const heroDescription = document.querySelector('.hero__description');
pagination.hidden = false;
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    const [title, highlight, description] = slides[index];
    const accent = document.createElement('span');
    accent.className = 'hero__accent';
    accent.textContent = highlight;
    heroTitle.replaceChildren(title + ' ', accent);
    heroDescription.textContent = description;
    dots.forEach((button) => button.setAttribute('aria-pressed', String(button === dot)));
  });
});

const dialog = document.querySelector('.detail');
document.querySelectorAll('[data-dialog]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const content = document.querySelector(link.hash);
    dialog.querySelector('#detail-title').textContent = content.dataset.title;
    dialog.querySelector('.detail__description').textContent = content.content.textContent;
    dialog.showModal();
  });
});

const newsletter = document.querySelector('.newsletter');
newsletter.querySelector('button').disabled = false;
newsletter.addEventListener('submit', (event) => {
  event.preventDefault();
  newsletter.reset();
  newsletter.querySelector('.newsletter__status').textContent = 'Email format accepted. This demo does not send or store email addresses.';
});
