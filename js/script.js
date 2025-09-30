window.addEventListener('load', windowLoad);
const html = document.documentElement;

function windowLoad() {
  document.addEventListener('click', documentActions);
  html.classList.add('loaded');
}
function documentActions(e) {
  const targetElement = e.target;
  if (targetElement.closest('.icon-menu')) {
    html.classList.toggle('menu-open');
  } else if (!targetElement.closest('.menu')) {
    html.classList.remove('menu-open');
  }
  targetElement.closest('.menu__link') && html.classList.contains('menu-open')
    ? html.classList.remove('menu-open')
    : null;
}
if (767 >= window.innerWidth) {
  const footerContainer = document.querySelector('.footer__container');
  const headerActions = document.querySelector('.header__actions');
  const headerMenu = document.querySelector('.header__menu');
  if (footerContainer) {
    headerMenu && footerContainer.insertAdjacentElement('afterbegin', headerMenu);
    headerActions && footerContainer.insertAdjacentElement('afterbegin', headerActions);
  }
}
