// server/index.js
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const tokenRouter = require('./routes/token');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/api/token', tokenRouter);

// Serve static client build files
app.use(express.static(path.join(__dirname, '../client/dist')));

// Fallback for SPA routing to serve index.html
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`QR Token testing platform running on http://localhost:${PORT}`);
});
