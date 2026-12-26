const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Données d'exemple pour peupler l'API
let archives = [
  {
    id: 1,
    title: "Facture Électricité",
    amount: 15000,
    date: "2026-12-01",
    type: "Facture",
    status: "Validé"
  },
  {
    id: 2,
    title: "Contrat de Location",
    amount: 120000,
    date: "2026-12-15",
    type: "Contrat",
    status: "En attente"
  },
  {
    id: 3,
    title: "Rapport Financier Q3",
    amount: 550000,
    date: "2026-10-20",
    type: "Rapport",
    status: "Archivé"
  }
];

let nextId = 4;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'ARCHIVE 3D Backend opérationnel' });
});

app.get('/api/archives', (req, res) => {
  const { year, month } = req.query;
  let result = archives;

  if (year) {
    result = result.filter(item => item.date.startsWith(year));
  }
  if (month) {
    result = result.filter(item => item.date.split('-')[1] === month);
  }

  res.status(200).json({ count: result.length, data: result });
});

app.post('/api/archives', (req, res) => {
  const { title, amount, date, type, status } = req.body;
  if (!title || !amount || !date) {
    return res.status(400).json({ error: "Champs requis manquants" });
  }

  const newEntry = {
    id: nextId++,
    title,
    amount: Number(amount),
    date,
    type: type || "Autre",
    status: status || "Nouveau"
  };

  archives.push(newEntry);
  res.status(201).json(newEntry);
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
