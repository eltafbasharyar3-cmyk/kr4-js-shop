function initModal() {
  const dialog = document.querySelector('#order-help');
  if (!dialog) return;
  const order = dialog.querySelector('a[href^="order.html"]');
  for (const button of document.querySelectorAll('[data-dialog-open]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const id = button.closest('[id].product-detail').id;
      order.href = 'order.html?product=' + id;
      dialog.showModal();
    });
  }
}

