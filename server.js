const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();
const { sendContact } = require('./server-lib/sendContact');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_PATH = '/Aadarsh_Portfolio';
const distDir = path.join(__dirname, 'dist');

app.use(cors());
app.use(express.json());

// Serve static Vite build under the configured base path and root
app.use(BASE_PATH, express.static(distDir));
app.use(express.static(distDir));

// Contact form -> Google SMTP (see .env.example)
app.post('/api/contact', async (req, res) => {
  try {
    const r = await sendContact(req.body, req.ip);
    res.status(r.status).json(r.ok ? { success: true } : { error: r.error });
  } catch (e) {
    console.error('contact mail failed:', e.message);
    res.status(500).json({ error: 'Could not send the message.' });
  }
});

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Redirect root to base path
app.get('/', (_req, res) => {
  res.redirect(BASE_PATH + '/');
});

// SPA fallback
app.get(`${BASE_PATH}/*`, (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}${BASE_PATH}/`);
});
