const form = document.getElementById('contact-form');
const status = document.getElementById('form-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending...';
  try {
    const response = await fetch('https://formspree.io/f/xyzpyozz', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error();
    status.textContent = 'Thank you for your message!';
    form.reset();
  } catch {
    status.textContent = 'Oops! There was a problem. Please email me directly.';
  }
  button.disabled = false;
});

const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const links = document.querySelectorAll('nav a');
const setMenu = (open) => {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
links.forEach((link) => link.addEventListener('click', () => setMenu(false)));

const highlight = () => {
  let current = 'home';
  document.querySelectorAll('section').forEach((s) => {
    if (s.getBoundingClientRect().top <= 150) current = s.id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = 'contact';
  links.forEach((l) => l.classList.toggle('active', l.hash === '#' + current));
};
document.addEventListener('scroll', highlight);
highlight();
