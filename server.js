const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Stockage temporaire en mémoire (à remplacer par une base de données en production)
const archives = [];
let nextId = 1;

// Route de vérification (utile pour Render)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'archive-backend' });
});

// Route racine
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API Archive Backend opérationnelle',
    endpoints: ['/health', '/api/archives']
  });
});

// Lister toutes les archives (avec filtres optionnels ?year=2026&month=12)
app.get('/api/archives', (req, res) => {
  const { year, month } = req.query;
  let result = archives;

  if (year) {
    result = result.filter((item) => String(item.year) === String(year));
  }
  if (month) {
    result = result.filter((item) => String(item.month) === String(month));
  }

  res.status(200).json({ count: result.length, data: result });
});

// Récupérer une archive par ID
app.get('/api/archives/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = archives.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Archive introuvable' });
  }

  return res.status(200).json({ data: item });
});

// Créer une nouvelle entrée d'archive
app.post('/api/archives', (req, res) => {
  const { title, year, month, type, amount, notes } = req.body || {};

  if (!title) {
    return res.status(400).json({ error: 'Le champ "title" est obligatoire' });
  }

  const entry = {
    id: nextId++,
    title: String(title).trim(),
    year: year ? Number(year) : new Date().getFullYear(),
    month: month ? Number(month) : new Date().getMonth() + 1,
    type: type || 'document',
    amount: amount !== undefined ? Number(amount) : null,
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  archives.push(entry);
  return res.status(201).json({ data: entry });
});

// Supprimer une archive
app.delete('/api/archives/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = archives.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Archive introuvable' });
  }

  const [deleted] = archives.splice(index, 1);
  return res.status(200).json({ deleted });
});

// Gestion des routes inexistantes (404)
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Gestion centralisée des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur serveur :', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});