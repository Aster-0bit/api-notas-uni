const express = require('express');
const app = express();

// Esto permite que tu API entienda datos en formato JSON
app.use(express.json());

app.get('/api', (req, res) => {
  res.send('¡API de notas funcionando!');
});

// Muy importante para Vercel
module.exports = app;