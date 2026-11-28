import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import Nota from './src/models/nota.js';

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.get('/api/notas', async (req, res) => {
  const notas = await Nota.find().sort({ createdAt: -1 });
  res.json(notas);
});

app.post('/api/notas', async (req, res) => {
  const { titulo, contenido } = req.body;
  if (!titulo) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }
  const nota = await Nota.create({ titulo, contenido });
  res.status(201).json(nota);
});

app.put('/api/notas/:id', async (req, res) => {
  const { titulo, contenido } = req.body;
  const nota = await Nota.findByIdAndUpdate(
    req.params.id,
    { titulo, contenido },
    { new: true }
  );
  if (!nota) return res.status(404).json({ error: 'Nota no encontrada' });
  res.json(nota);
});

app.delete('/api/notas/:id', async (req, res) => {
  const nota = await Nota.findByIdAndDelete(req.params.id);
  if (!nota) return res.status(404).json({ error: 'Nota no encontrada' });
  res.status(204).end();
});

app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'El id no es válido' });
  }
  console.error(err.message);
  res.status(500).json({ error: 'Algo salió mal en el servidor' });
});

const PORT = process.env.PORT || 3000;
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ Conectado a MongoDB -> BD:', mongoose.connection.name);
  app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
} catch (error) {
  console.error('❌ No me pude conectar a MongoDB:', error.message);
}