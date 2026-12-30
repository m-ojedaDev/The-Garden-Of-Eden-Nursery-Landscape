const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const estimateForm = document.querySelector('#estimateForm');
const formSuccess = document.querySelector('#formSuccess');

estimateForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!estimateForm.reportValidity()) return;

  const formData = new FormData(estimateForm);
  const firstName = String(formData.get('firstName') || '').trim();
  const service = String(formData.get('service') || 'your project');

  formSuccess.querySelector('strong').textContent = `Thanks${firstName ? `, ${firstName}` : ''} — your ${service.toLowerCase()} request is ready!`;
  formSuccess.hidden = false;
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  estimateForm.reset();
});
