const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const productController = require('./controllers/productController');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', productController.index);
app.get('/products/new', productController.newForm);
app.post('/products', productController.create);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
