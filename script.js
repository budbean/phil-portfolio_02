document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('main img').forEach((img) => {
    const show = () => img.classList.add('is-loaded');
    if (img.complete) requestAnimationFrame(() => requestAnimationFrame(show));
    else { img.addEventListener('load', show); img.addEventListener('error', show); }
  });

  const button = document.querySelector('.menu-button');
  const nav = document.getElementById('nav');
  const main = document.getElementById('main');
  const footer = document.querySelector('.site-footer');
  const setMenu = (open) => {
    button.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    main.inert = footer.inert = open;
  };
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); button.focus(); }
  });
  matchMedia('(min-width: 44.01rem)').addEventListener('change', () => setMenu(false));
});
