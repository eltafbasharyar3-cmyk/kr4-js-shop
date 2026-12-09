function element(tag, value = '', ...classes) {
  const node = document.createElement(tag);
  if (classes.length) node.classList.add(...classes);
  node.textContent = value;
  return node;
}

let announcementTimer;
function announce(message) {
  const status = document.querySelector('#shop-announcement');
  status.textContent = message;
  status.classList.add('shop-announcement--shown');
  clearTimeout(announcementTimer);
  announcementTimer = setTimeout(() => {
    status.classList.remove('shop-announcement--shown');
    status.textContent = '';
  }, 3500);
}

initCatalog();
initCart();
initForms();
initModal();

