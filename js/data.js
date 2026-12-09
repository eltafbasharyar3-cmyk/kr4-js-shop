const categories = {
  laptops: 'Ноутбуки', phones: 'Смартфоны',
  audio: 'Аудио', accessories: 'Аксессуары'
};

const products = [
  {id: 'orbit', title: 'Orbit 14 Pro', category: 'laptops', price: 89990, isAvailable: true, image: 'orbit', description: '14″ OLED · 16 ГБ · SSD 512 ГБ'},
  {id: 'forma', title: 'Forma 15 Air', category: 'laptops', price: 69990, isAvailable: true, image: 'forma', description: '15,6″ IPS · 16 ГБ · SSD 512 ГБ'},
  {id: 'pulse', title: 'Pulse X1', category: 'phones', price: 44990, isAvailable: true, image: 'pulse', description: '128 ГБ · AMOLED · 5G'},
  {id: 'pulse-256', title: 'Pulse X1 256 ГБ', category: 'phones', price: 49990, isAvailable: true, image: 'pulse', description: '256 ГБ · AMOLED · 5G'},
  {id: 'echo', title: 'Echo Studio', category: 'audio', price: 14990, isAvailable: true, image: 'echo', description: 'Bluetooth · ANC · до 40 ч'},
  {id: 'wave', title: 'Wave Mini', category: 'audio', price: 6490, isAvailable: true, image: 'wave', description: '12 Вт · IP67 · до 12 ч'},
  {id: 'shift', title: 'Shift M2', category: 'accessories', price: 3490, isAvailable: true, image: 'shift', description: 'До 4000 DPI · 5 кнопок'},
  {id: 'shift-kit', title: 'Shift M2 Travel Kit', category: 'accessories', price: 4490, isAvailable: false, image: 'shift', description: 'Мышь Shift M2 и дорожный чехол'}
];

const productById = new Map(products.map(product => [product.id, product]));
const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0
});

