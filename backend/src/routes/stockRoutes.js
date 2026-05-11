const express = require('express');
const { updateStock } = require('../controllers/stockController');

const router = express.Router();

router.put('/update', updateStock);

module.exports = router;
