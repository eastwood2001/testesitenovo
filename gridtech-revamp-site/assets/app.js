document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    button.closest('.faq-item').classList.toggle('open');
  });
});
const topbar = document.querySelector('.topbar');
const toggle = document.querySelector('.mobile-toggle');
if (topbar && toggle) {
  toggle.addEventListener('click', () => topbar.classList.toggle('menu-open'));
}
