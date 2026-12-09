const cartKey = 'impulse-kr4-cart-v1';
let cart = new Map();
let promo = false;

try {
  const saved = JSON.parse(localStorage.getItem(cartKey));
  if (Array.isArray(saved)) {
    for (const entry of saved) {
      if (!Array.isArray(entry)) continue;
      const [id, quantity] = entry;
      if (productById.get(id)?.isAvailable && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
        cart.set(id, quantity);
      }
    }
  }
} catch {
  // The cart remains usable in memory if browser storage is unavailable.
}

function cartTotals() {
  const subtotal = [...cart].reduce((sum, [id, quantity]) =>
    sum + productById.get(id).price * quantity, 0);
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  return {subtotal, discount, total: subtotal - discount};
}

function updateCart() {
  const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  for (const badge of document.querySelectorAll('[data-cart-count]')) {
    badge.textContent = String(count);
  }
  const list = document.querySelector('#cart-items');
  if (list) {
    list.replaceChildren();
    for (const [id, quantity] of cart) {
      const product = productById.get(id);
      const row = element('li', '', 'panel', 'cart-row');
      const name = element('a', product.title);
      name.href = 'product.html#' + id;
      const label = element('label', 'Количество');
      const input = element('input');
      input.type = 'number';
      input.min = '1';
      input.max = '99';
      input.value = quantity;
      input.dataset.quantity = id;
      input.setAttribute('aria-label', 'Количество — ' + product.title);
      label.append(input);
      const remove = element('button', 'Удалить', 'button', 'button--secondary');
      remove.type = 'button';
      remove.dataset.removeProduct = id;
      remove.setAttribute('aria-label', 'Удалить ' + product.title);
      row.append(name, label, element('strong', rubles.format(quantity * product.price)), remove);
      list.append(row);
    }
    const {subtotal, discount, total} = cartTotals();
    document.querySelector('#cart-empty').hidden = count > 0;
    document.querySelector('#cart-summary').hidden = count === 0;
    document.querySelector('#cart-subtotal').textContent = rubles.format(subtotal);
    document.querySelector('#cart-discount').textContent = rubles.format(discount);
    document.querySelector('#cart-total').textContent = rubles.format(total);
  }
}

function persistCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify([...cart]));
  } catch {
    // The current page still reflects the in-memory state.
  }
  updateCart();
}

function initCart() {
  document.addEventListener('click', event => {
    const add = event.target.closest('[data-add-product]');
    const remove = event.target.closest('[data-remove-product]');
    if (add) {
      const id = add.dataset.addProduct;
      const product = productById.get(id);
      if (!product?.isAvailable) return;
      const quantity = cart.get(id) || 0;
      if (quantity >= 99) {
        announce('Достигнут предел количества для этой модели.');
        return;
      }
      cart.set(id, quantity + 1);
      persistCart();
      announce(product.title + ' — добавлено в корзину.');
    }
    if (remove) {
      cart.delete(remove.dataset.removeProduct);
      persistCart();
      announce('Товар удалён из корзины.');
      document.querySelector('#cart-title').focus();
    }
  });
  document.querySelector('#cart-items')?.addEventListener('change', event => {
    const input = event.target;
    const id = input.dataset.quantity;
    if (!cart.has(id)) return;
    if (!input.value || !input.validity.valid) {
      input.value = cart.get(id);
      announce('Укажите целое количество от 1 до 99.');
      return;
    }
    cart.set(id, Number(input.value));
    persistCart();
    document.querySelector('[data-quantity="' + id + '"]').focus();
  });
  document.querySelector('#promo-form')?.addEventListener('submit', event => {
    event.preventDefault();
    promo = event.currentTarget.elements.code.value.trim().toUpperCase() === 'IMPULSE10';
    updateCart();
    document.querySelector('#promo-status').textContent = promo
      ? 'Промокод применён. Скидка 10%.' : 'Промокод не распознан.';
  });
  updateCart();
}

