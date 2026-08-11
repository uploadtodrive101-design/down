const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mock = require('./mockData');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API
app.get('/api/downloads', (req, res) => {
  res.json(mock.items);
});

app.get('/api/dashboard', (req, res) => {
  res.json({ stats: mock.stats, recent: mock.recent });
});

app.get('/api/download/:id', (req, res) => {
  const id = req.params.id;
  const item = mock.items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

// simulate starting a download
app.post('/api/download/:id', (req, res) => {
  const id = req.params.id;
  const item = mock.items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });

  // in a real app we'd enqueue a job; here we just return a simulated task
  const task = {
    taskId: `task_${Date.now()}`,
    id: item.id,
    status: 'started',
    message: 'Download started (simulated)'
  };
  res.json(task);
});

app.listen(port, () => {
  console.log(`DOWN server listening on http://localhost:${port}`);
});
