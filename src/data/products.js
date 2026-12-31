// Perfumes de demostración. Para editar el catálogo basta con cambiar esta lista.
// `id` debe ser único: identifica el producto en el pedido guardado y su foto en public/productos/.
// `price` es opcional (por ejemplo, price: 45990); sin él se muestra "Precio por consultar".
export const products = [
  {
    id: 'khamrah',
    brand: 'Lattafa',
    name: 'Khamrah',
    size: '100 ml',
    audience: 'Unisex',
    notes: ['Canela, nuez moscada', 'Dátiles, praliné', 'Vainilla, haba tonka'],
  },
  {
    id: 'yara',
    brand: 'Lattafa',
    name: 'Yara',
    size: '100 ml',
    audience: 'Mujer',
    notes: ['Naranja, durazno', 'Rosa, jazmín', 'Almizcle, sándalo'],
  },
  {
    id: 'liquid-brun',
    brand: 'French Avenue',
    name: 'Liquid Brun',
    size: '100 ml',
    audience: 'Hombre',
    notes: ['Bergamota, canela', 'Ámbar, rosa', 'Vainilla, sándalo'],
  },
  {
    id: 'vulcan-sable',
    brand: 'French Avenue',
    name: 'Vulcan Sable',
    size: '100 ml',
    audience: 'Unisex',
    notes: ['Especias', 'Acordes ambarados', 'Ámbar, maderas'],
  },
  {
    id: 'hawas-rouge',
    brand: 'Rasasi',
    name: 'Hawas Rouge',
    size: '100 ml',
    audience: 'Mujer',
    notes: ['Pera, bergamota', 'Jazmín, rosa', 'Ámbar, vainilla'],
  },
  {
    id: 'hawas-ice',
    brand: 'Rasasi',
    name: 'Hawas Ice',
    size: '100 ml',
    audience: 'Hombre',
    notes: ['Manzana, limón', 'Ciruela, cardamomo', 'Almizcle, musgo'],
  },
  {
    id: 'club-de-nuit',
    brand: 'Armaf',
    name: 'Club de Nuit Intense',
    size: '200 ml',
    audience: 'Hombre',
    notes: ['Manzana, piña', 'Abedul, rosa', 'Almizcle, vainilla'],
  },
  {
    id: 'odyssey',
    brand: 'Armaf',
    name: 'Odyssey Mandarin Sky',
    size: '100 ml',
    audience: 'Hombre',
    notes: ['Mandarina, limón', 'Jazmín, rosa', 'Almizcle, maderas'],
  },
  {
    id: '9pm',
    brand: 'Afnan',
    name: '9pm',
    size: '100 ml',
    audience: 'Hombre',
    notes: ['Manzana, canela', 'Azahar, lavanda', 'Vainilla, pachulí'],
  },
  {
    id: '9pm-femme',
    brand: 'Afnan',
    name: '9pm Pour Femme',
    size: '100 ml',
    audience: 'Mujer',
    notes: ['Frambuesa, grosella', 'Rosa, peonía', 'Vainilla, sándalo'],
  },
  {
    id: 'amber-oud',
    brand: 'Al Haramain',
    name: 'Amber Oud Gold',
    size: '120 ml',
    audience: 'Unisex',
    notes: ['Bergamota, frutas', 'Melocotón, piña', 'Vainilla, ámbar'],
  },
  {
    id: 'dubai-night',
    brand: 'Al Haramain',
    name: 'Amber Oud Dubai Night',
    size: '100 ml',
    audience: 'Unisex',
    notes: ['Azafrán, bergamota', 'Oud, rosa búlgara', 'Haba tonka, ámbar'],
  },
  {
    id: 'malachite',
    brand: 'Maison Alhambra',
    name: 'Sceptre Malachite',
    size: '100 ml',
    audience: 'Unisex',
    notes: ['Especias', 'Aromáticas', 'Maderas'],
  },
  {
    id: 'la-voie',
    brand: 'Maison Alhambra',
    name: 'La Voie',
    size: '100 ml',
    audience: 'Mujer',
    notes: ['Mandarina, pimienta rosa', 'Rosa, flor de naranjo', 'Vainilla, pachulí'],
  },
];

export const brands = [...new Set(products.map(({ brand }) => brand))];
export const audiences = ['Todos', 'Mujer', 'Hombre', 'Unisex'];

const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
export const priceLabel = (price) => (price ? currency.format(price) : 'Precio por consultar');
export const imageUrl = (product) => `/productos/${product.id}.webp`;
