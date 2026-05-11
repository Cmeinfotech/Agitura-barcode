const sheetsService = require('../googleSheets/sheetsService');
const { addHistory } = require('../services/historyService');
const { requireFields, toNumber } = require('../utils/validators');

async function getProduct(req, res, next) {
  try {
    const { barcode } = req.params;
    const product = await sheetsService.findProductByBarcode(barcode);

    if (!product) {
      addHistory({
        type: 'scan',
        barcode,
        message: `Barcode ${barcode} scanned. Product not found.`,
      });
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    addHistory({
      type: 'scan',
      barcode,
      productName: product.productName,
      message: `${product.productName} scanned successfully.`,
    });

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    requireFields(req.body, ['barcode', 'productName', 'category', 'store', 'stock', 'unit']);
    const stock = toNumber(req.body.stock, 'stock');
    if (stock < 0) {
      const error = new Error('Initial stock cannot be negative.');
      error.status = 400;
      throw error;
    }

    const product = await sheetsService.addProduct({
      ...req.body,
      barcode: String(req.body.barcode).trim(),
      productName: String(req.body.productName).trim(),
      stock,
    });

    if (!product) {
      const error = new Error('Product was added to sheet but could not be verified. Please refresh.');
      error.status = 500;
      throw error;
    }

    addHistory({
      type: 'create',
      barcode: product.barcode,
      productName: product.productName,
      store: req.body.store,
      newStock: stock,
      message: `${product.productName} created in ${req.body.store} with ${stock} ${req.body.unit}.`,
    });

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

module.exports = { getProduct, createProduct };
