const { getHistory } = require('../services/historyService');

function listHistory(_req, res) {
  res.json({ success: true, data: getHistory() });
}

module.exports = { listHistory };
