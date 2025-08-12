// Mobile menu toggle
document.querySelector('.hamburger')?.addEventListener('click', () => {
  document.querySelector('.main-menu')?.classList.toggle('open');
});

// Desktop dropdowns
document.querySelectorAll('.menu-item-has-children').forEach((li) => {
  li.addEventListener('mouseenter', () => li.classList.add('open'));
  li.addEventListener('mouseleave', () => li.classList.remove('open'));
});
