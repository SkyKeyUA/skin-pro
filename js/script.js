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
  if (targetElement.closest('.product-content__tabs button')) {
    const clickedBtn = targetElement.closest('.product-content__tabs button');
    const buttonList = Array.from(document.querySelectorAll('.product-content__tabs button'));
    const tabList = Array.from(document.querySelectorAll('.tab-content__block'));
    if (buttonList && buttonList.length && tabList && tabList.length) {
      buttonList.forEach((button) => button.classList.remove('active'));
      tabList.forEach((tab) => tab.classList.remove('active'));
      const index = buttonList.indexOf(clickedBtn);
      clickedBtn.classList.add('active');
      if (index > -1 && tabList[index]) {
        tabList[index].classList.add('active');
      }
    }
  }
}
const username = document.getElementById('username');
const password = document.getElementById('password');

if (username) {
  username.addEventListener('change', (e) => {
    const ok = username.validity.valid && username.value.trim() !== '';
    username.classList.toggle('is-invalid', !ok);
    username.classList.toggle('is-valid', ok);

    const label = document.querySelector('label[for="username"]') || username.labels?.[0];
    if (label) label.classList.toggle('d-none', !ok);

    const form = e.target.form;
    const btn = form?.querySelector('button[type="submit"]');
    if (btn) btn.disabled = !form.checkValidity();
  });
}

if (password) {
  password.addEventListener('change', (e) => {
    const ok = password.value.trim() !== '';
    password.classList.toggle('is-invalid', !ok);
    password.classList.toggle('is-valid', ok);

    const label = document.querySelector('label[for="password"]') || password.labels?.[0];
    if (label) label.classList.toggle('d-none', !ok);

    const form = e.target.form;
    const btn = form?.querySelector('button[type="submit"]');
    if (btn) btn.disabled = !form.checkValidity();
  });
}
