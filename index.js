// backend/index.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let tasks = []; // temp in-memory store for now

app.get('/api/hello', (req, res) => res.json({ message: 'Plan. Focus. Achieve.' }));

// Tasks CRUD
app.get('/api/tasks', (req, res) => res.json(tasks));
app.post('/api/tasks', (req, res) => {
  const task = { id: Date.now().toString(), ...req.body, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});
app.put('/api/tasks/:id', (req, res) => {
  const id = req.params.id;
  tasks = tasks.map(t => t.id === id ? { ...t, ...req.body } : t);
  res.json(tasks.find(t => t.id === id));
});
app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  res.status(204).end();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
