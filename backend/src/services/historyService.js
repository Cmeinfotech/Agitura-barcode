const { nowStamp } = require('../utils/date');

const history = [];

function addHistory(entry) {
  const item = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    timestamp: nowStamp(),
    ...entry,
  };
  history.unshift(item);
  if (history.length > 200) history.pop();
  return item;
}

function getHistory() {
  return history;
}

module.exports = { addHistory, getHistory };
