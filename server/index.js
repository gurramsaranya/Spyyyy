import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'state.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function readPersistedState() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading state.json:', err);
  }
  return null;
}

function writePersistedState(state) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing state.json:', err);
    return false;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'JEEVANSETU AI Coordination API',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/state', (_req, res) => {
  const state = readPersistedState();
  if (!state) {
    return res.status(404).json({ ok: false, message: 'No persisted state yet; initialize on client.' });
  }
  return res.json({ ok: true, state });
});

app.put('/api/state', (req, res) => {
  const { state } = req.body || {};
  if (!state || typeof state !== 'object') {
    return res.status(400).json({ ok: false, message: 'Invalid state payload' });
  }
  writePersistedState(state);
  return res.json({ ok: true });
});

app.post('/api/reset', (_req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      fs.unlinkSync(DATA_FILE);
    }
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, message: String(err) });
  }
});

// Serve production Vite build & React Router SPA fallback (Express 5 compatible)
if (fs.existsSync(INDEX_HTML)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
      return next();
    }
    return res.sendFile(INDEX_HTML);
  });
}

app.listen(PORT, () => {
  console.log(`[JEEVANSETU API] Listening on http://localhost:${PORT}`);
});
