const express = require('express');
const { createProduct, getProduct } = require('../controllers/productController');

const router = express.Router();

router.get('/:barcode', getProduct);
router.post('/', createProduct);

module.exports = router;
