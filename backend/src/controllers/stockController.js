const sheetsService = require('../googleSheets/sheetsService');
const { addHistory } = require('../services/historyService');
const { requireFields, toNumber } = require('../utils/validators');

function sameStore(left, right) {
  return String(left || '').trim().toLowerCase() === String(right || '').trim().toLowerCase();
}

async function updateStock(req, res, next) {
  try {
    requireFields(req.body, ['barcode', 'store', 'action', 'quantity']);
    const { barcode, store, action } = req.body;
    const quantity = toNumber(req.body.quantity, 'quantity');

    if (!['add', 'remove'].includes(action)) {
      const error = new Error('action must be add or remove.');
      error.status = 400;
      throw error;
    }
    if (quantity <= 0) {
      const error = new Error('quantity must be greater than zero.');
      error.status = 400;
      throw error;
    }

    const product = await sheetsService.findProductByBarcode(barcode);
    if (!product) {
      const error = new Error('Product not found.');
      error.status = 404;
      throw error;
    }

    const row = product.stores.find(item => sameStore(item.store, store));
    if (!row) {
      if (action === 'remove') {
        const error = new Error(`No stock row found for ${store}.`);
        error.status = 404;
        throw error;
      }

      const createdProduct = await sheetsService.addProduct({
        barcode: product.barcode,
        productName: product.productName,
        category: product.category,
        store,
        stock: quantity,
        unit: product.unit,
        description: product.description,
      });

      addHistory({
        type: 'create',
        barcode: String(barcode),
        productName: product.productName,
        store,
        quantity,
        oldStock: 0,
        newStock: quantity,
        message: `${product.productName} added to ${store}.`,
      });

      return res.status(201).json({
        success: true,
        data: {
          productName: product.productName,
          oldStock: 0,
          newStock: quantity,
          product: createdProduct,
        },
      });
    }

    const newStock = action === 'add' ? row.stock + quantity : row.stock - quantity;
    if (newStock < 0) {
      const error = new Error('Stock cannot be negative.');
      error.status = 400;
      throw error;
    }

    const result = await sheetsService.updateStock({ barcode, store, newStock });
    addHistory({
      type: 'update',
      barcode: String(barcode),
      productName: product.productName,
      store,
      quantity,
      oldStock: result.oldStock,
      newStock: result.newStock,
      message: `${product.productName} ${action === 'add' ? 'added to' : 'removed from'} ${store}.`,
    });

    res.json({
      success: true,
      data: {
        productName: product.productName,
        oldStock: result.oldStock,
        newStock: result.newStock,
        product: result.product,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { updateStock };
