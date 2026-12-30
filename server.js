import express from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ENTRY_FILE = path.join(__dirname, 'pool-dash.html');

app.use(compression());

const sendGame = (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.sendFile(ENTRY_FILE);
};

app.get(['/', '/index.html', '/pool-dash.html'], sendGame);

app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

app.use(sendGame);

app.listen(PORT, HOST, () => {
  console.log(`Pool Dash server running at http://${HOST}:${PORT}`);
});
