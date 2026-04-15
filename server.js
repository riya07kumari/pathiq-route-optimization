const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Health check
app.get('/api/health', (_, res) => res.json({ status: 'ok', version: 'v4' }));

// Mock route report submission
app.post('/api/report', (req, res) => {
  const { from, to, incident } = req.body;
  console.log(`[REPORT] ${from} → ${to}: ${incident}`);
  res.json({ success: true, id: Date.now() });
});

// Simulation endpoint — triggers edge spike
app.post('/api/simulate', (req, res) => {
  const { edge } = req.body;
  res.json({ spike: edge, duration: 120, severity: 'HIGH' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`PathIQ v4 backend → http://localhost:${PORT}`));
