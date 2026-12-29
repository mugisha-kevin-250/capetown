// Standalone frontend host for CapeTown.
// Intentionally does not import server.js, connect to MongoDB, or run backend startup tasks.
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 10000;
const ROOT = __dirname;

app.disable('x-powered-by');
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok', service: 'capetown-frontend' }));
app.use((req, res, next) => {
  if (req.path === '/' || req.path.endsWith('.html') || req.path === '/service-worker.js') {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});
app.use(express.static(ROOT, { index: 'index.html', extensions: ['html'] }));
app.get('/api/*', (req, res) => res.status(404).json({ error: 'API is hosted by the CapeTown backend.' }));
app.get('*', (req, res) => res.sendFile(path.join(ROOT, 'index.html')));
app.listen(PORT, '0.0.0.0', () => console.log('CapeTown frontend listening on port ' + PORT));
