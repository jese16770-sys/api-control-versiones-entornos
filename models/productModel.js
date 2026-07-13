let products = [
  { id: 1, name: 'Lapicero', price: 1.5 },
  { id: 2, name: 'Cuaderno', price: 3.0 }
];

let nextId = 3;

exports.getAll = () => products;

exports.create = (data) => {
  const p = { id: nextId++, name: data.name, price: data.price };
  products.push(p);
  return p;
};
