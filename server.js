const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const recipeRoutes = require('./routes/recipes');
app.use('/api/recipes', recipeRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'OK' });
});

app.get(/^(?!\/api).+/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error. Please try again.',
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('\n🍳 AI Recipe Finder Server');
  console.log('─────────────────────────────────────');
  console.log(`✅  Server running at: http://localhost:${PORT}`);
  console.log(`📡  API endpoint:      http://localhost:${PORT}/api/recipes`);
  console.log(`💡  Health check:      http://localhost:${PORT}/api/health`);
  console.log('─────────────────────────────────────\n');
});

module.exports = app;
