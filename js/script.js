const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation menu');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Replace this placeholder with your real email before publishing.
const contactEmail = 'YOUR_EMAIL@example.com';
const emailLink = document.querySelector('#email-link');
if (emailLink && contactEmail !== 'YOUR_EMAIL@example.com') {
  emailLink.href = `mailto:${contactEmail}?subject=${encodeURIComponent('Project inquiry for YasirVision AI')}`;
}
