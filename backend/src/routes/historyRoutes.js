const express = require('express');
const { listHistory } = require('../controllers/historyController');

const router = express.Router();

router.get('/', listHistory);

module.exports = router;
