// test-server-pid.js
const express = require('express');
const app = express();
app.get('/ping', (req, res) => res.send('pong'));
const PORT = process.env.PORT || 3000;
console.log('PID:', process.pid);
app.listen(PORT, '0.0.0.0', () => console.log(`Listening on 0.0.0.0:${PORT}`));
setInterval(()=>{}, 1000);
