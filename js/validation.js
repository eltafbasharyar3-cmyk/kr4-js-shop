function initForms() {
  const form = document.querySelector('[data-demo-form]');
  if (!form) return;
  const result = document.querySelector('#form-status');
  const topic = form.elements.topic;
  if (form.id === 'order-form') {
    for (const product of products.filter(item => item.isAvailable)) {
      topic.add(new Option(product.title, product.id));
    }
    const params = new URLSearchParams(location.search);
    if (params.get('cart') === '1' && cart.size) {
      topic.add(new Option('Товары из корзины (' + cart.size + ' поз.)', 'cart'));
      topic.value = 'cart';
    } else if (productById.get(params.get('product'))?.isAvailable) {
      topic.value = params.get('product');
    }
  }

  const fields = [...form.querySelectorAll('[required]')];
  for (const field of fields) {
    const error = element('small', '', 'field-error');
    error.id = field.id + '-error';
    error.hidden = true;
    field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'), error.id].filter(Boolean).join(' '));
    if (field.type === 'checkbox') field.parentElement.after(error);
    else field.after(error);
  }
  function messageFor(field) {
    if (field.validity.valueMissing || (field.name === 'name' && !field.value.trim())) {
      return field.type === 'checkbox' ? 'Подтвердите согласие.' : 'Заполните это поле.';
    }
    if (field.type === 'email' && !field.validity.valid) return 'Введите корректный e-mail.';
    if (field.type === 'tel' && (!field.validity.valid || !/^\d{10,15}$/.test(field.value.replace(/[^0-9]/g, '')))) {
      return 'Введите телефон с 10–15 цифрами.';
    }
    return '';
  }
  function showError(field, message) {
    const error = document.getElementById(field.id + '-error');
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
  function refreshField(event) {
    if (event.target.getAttribute('aria-invalid') === 'true') {
      showError(event.target, messageFor(event.target));
    }
    result.textContent = '';
    result.classList.remove('form-status--success');
  }
  form.addEventListener('input', refreshField);
  form.addEventListener('change', refreshField);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => {
      const message = messageFor(field);
      showError(field, message);
      return Boolean(message);
    });
    if (invalid.length) {
      result.classList.remove('form-status--success');
      result.textContent = 'Проверьте выделенные поля.';
      invalid[0].focus();
      return;
    }
    const selected = topic.selectedOptions[0].textContent;
    result.textContent = 'Готово: «' + selected + '». Данные проверены в браузере.';
    result.classList.add('form-status--success');
    form.reset();
    result.focus();
  });
  form.querySelector('[type=submit]').disabled = false;
}

