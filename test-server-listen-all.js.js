// test-server-listen-all.js
const express = require('express');
const app = express();
app.use(express.json());
app.post('/api/register', (req, res) => {
  console.log('POST /api/register from', req.ip, 'body:', req.body);
  res.json({ ok: true, body: req.body });
});
const PORT = 8000;
// forcer IPv4 sur toutes les interfaces
app.listen(PORT, '0.0.0.0', () => console.log(`Listening on 0.0.0.0:${PORT}`));
