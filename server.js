// server.js — Entry point for FinanceIQ
const express = require('express');
const path = require('path');
const apiRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON and form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes: /api/signup, /api/login, /api/calculate
app.use('/api', apiRoutes);

// Pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Serve only the frontend files. Serving the whole folder would also expose
// server code and users.json (password hashes), so we list the files explicitly.
const PUBLIC_FILES = ['index.html', 'dashboard.html', 'style.css', 'script.js'];
PUBLIC_FILES.forEach(file => {
  app.get('/' + file, (req, res) => res.sendFile(path.join(__dirname, file)));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ FinanceIQ running at http://localhost:${PORT}`);
});
