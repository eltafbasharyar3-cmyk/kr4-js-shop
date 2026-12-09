function buildProductCard(product) {
  const card = element('article', '', 'product-card');
  const media = element('div', '', 'product-card__media');
  const image = element('img');
  const base = 'images/' + product.image;
  image.src = base + '.webp';
  image.srcset = base + '-240.webp 240w, ' + base + '-360.webp 360w, ' + base + '.webp 512w';
  image.sizes = '(min-width: 62rem) 30vw, (min-width: 36rem) 46vw, 94vw';
  image.alt = product.title;
  image.width = image.height = 512;
  image.loading = 'lazy';
  media.append(image);
  const body = element('div', '', 'product-card__body');
  const details = element('a', 'Подробнее');
  details.href = 'product.html#' + product.id;
  details.setAttribute('aria-label', 'Подробнее о ' + product.title);
  const add = element('button', product.isAvailable ? 'В корзину' : 'Нет в наличии', 'button');
  add.type = 'button';
  add.dataset.addProduct = product.id;
  add.disabled = !product.isAvailable;
  const actions = element('div', '', 'actions');
  actions.append(details, add);
  body.append(element('p', categories[product.category], 'eyebrow'),
    element('h3', product.title), element('p', product.description),
    element('strong', rubles.format(product.price)), actions);
  card.append(media, body);
  return card;
}

function initCatalog() {
  const form = document.querySelector('#catalog-filters');
  if (!form) return;
  const grid = document.querySelector('#catalog-grid');
  const status = document.querySelector('#catalog-status');
  const empty = document.querySelector('#catalog-empty');
  const {search, category, sort, available} = form.elements;
  for (const [value, label] of Object.entries(categories)) {
    category.add(new Option(label, value));
  }
  const initial = new URLSearchParams(location.search).get('category');
  if (Object.hasOwn(categories, initial)) category.value = initial;
  const compare = {
    'price-up': (a, b) => a.price - b.price,
    'price-down': (a, b) => b.price - a.price,
    title: (a, b) => a.title.localeCompare(b.title, 'ru', {numeric: true})
  };
  function render() {
    const query = search.value.trim().toLocaleLowerCase('ru');
    const matches = products.filter(product =>
      product.title.toLocaleLowerCase('ru').includes(query)
      && (!category.value || product.category === category.value)
      && (!available.checked || product.isAvailable));
    if (compare[sort.value]) matches.sort(compare[sort.value]);
    grid.replaceChildren();
    grid.append(...matches.map(buildProductCard));
    status.textContent = 'Найдено товаров: ' + matches.length;
    empty.hidden = matches.length > 0;
  }
  search.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', event => event.preventDefault());
  for (const reset of document.querySelectorAll('[data-reset-filters]')) {
    reset.addEventListener('click', () => {
      form.reset();
      render();
      search.focus();
    });
  }
  render();
}

