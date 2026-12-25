const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route de test / santé (utile pour Render ou le monitoring)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'Archive-backend' });
});

// Exemple de route API
app.get('/api/archives', (req, res) => {
  res.json({ items: [] });
});

app.listen(PORT, () => {
  console.log(⁠ Server listening on port ${PORT} ⁠);
});
