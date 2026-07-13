const Product = require('../models/productModel');

exports.index = (req, res) => {
  const products = Product.getAll();
  res.render('index', { products });
};

exports.newForm = (req, res) => {
  res.render('new');
};

exports.create = (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).send('Name and price required');
  }
  Product.create({ name, price: parseFloat(price) });
  res.redirect('/');
};
