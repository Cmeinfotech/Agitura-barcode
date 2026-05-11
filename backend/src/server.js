require('dotenv').config();
const app = require('./app');

const port = process.env.PORT || 5000;
const host = process.env.HOST || '0.0.0.0';

app.listen(port, host, () => {
  console.log(`Agritura Scanner API running on http://${host}:${port}`);
});
