// server.js — entry point for running this backend as a traditional
// long-running Node server (Render, Railway, Fly.io, a VPS, or local dev).
// NOT used on Vercel — Vercel invokes api/index.js instead, which reuses the
// same router from src/app.js without ever calling .listen().
'use strict';
const http = require('http');
const db = require('./db');
const router = require('./app');

const PORT = process.env.PORT || 3001;
const server = http.createServer((req, res) => router.handle(req, res));

db.ready
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Twizon backend listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });

module.exports = server;
