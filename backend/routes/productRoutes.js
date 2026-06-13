const express = require('express');
const router = express.Router();
const {
  getProducts,
  getLowStockProducts,
  addProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.get('/', getProducts);

router.get('/low-stock', getLowStockProducts);

router.post('/', addProduct);

router.put('/:id', updateProduct);

router.delete('/:id', deleteProduct);

module.exports = router;
