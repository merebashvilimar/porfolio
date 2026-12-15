import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { content } from './content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4100;

app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// All portfolio copy lives on the server, so it can later move to a DB or CMS.
app.get('/api/content', (_req, res) => res.json(content));

// In production the Node server also serves the built React app.
const dist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.listen(PORT, () => console.log(`Portfolio API on http://localhost:${PORT}`));
