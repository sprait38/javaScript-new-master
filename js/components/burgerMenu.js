export function initBurgerMenu() {
  const menu = document.querySelector('.main-menu');
  const openBtn = document.querySelector('.header__catalog-btn');
  const closeBtn = menu?.querySelector('.main-menu__close');

  if (!menu || !openBtn) return;

  const openMenu = () => menu.classList.add('main-menu--active');
  const closeMenu = () => menu.classList.remove('main-menu--active');

  openBtn.addEventListener('click', openMenu);

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  menu.addEventListener('click', (e) => {
    if (e.target === menu) {
      closeMenu();
    }
  });
}