import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, 'data.json');

// Initial data structure
const INITIAL_DATA = {
  candidates: [],
  notifications: [
    { id: '1', title: 'Gramin Dak Sevak (GDS) Online Engagement Special Drive schedule 3', content: 'Applications are now open for Schedule 3.', category: 'recruitment', date: '2026-01-15', isNew: true, isActive: true },
    { id: '2', title: 'Gramin Dak Sevak (GDS) Online Engagement Special Drive schedule 2', content: 'Applications are now open for Schedule 2.', category: 'recruitment', date: '2025-10-01', isNew: false, isActive: true },
    { id: '3', title: 'Gramin Dak Sevak (GDS) Online Engagement Special Drive schedule 1', content: 'Applications are now open for Schedule 1.', category: 'recruitment', date: '2025-06-01', isNew: false, isActive: true }
  ],
  vacancies: [],
  importantDates: {
    start: '2026-01-15',
    end: '2026-02-15'
  }
};

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_DATA, null, 2));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));

  // Helper to read/write data
  const getData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  const saveData = (data: any) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  // --- API Routes ---

  // Candidates
  app.get('/api/candidates', (req, res) => res.json(getData().candidates));
  app.post('/api/candidates', (req, res) => {
    const data = getData();
    const newCandidate = { ...req.body, id: Date.now().toString() };
    data.candidates.push(newCandidate);
    saveData(data);
    res.json(newCandidate);
  });
  app.put('/api/candidates/:id', (req, res) => {
    const data = getData();
    const index = data.candidates.findIndex((c: any) => c.id === req.params.id || c.registrationNumber === req.params.id);
    if (index > -1) {
      data.candidates[index] = { ...data.candidates[index], ...req.body };
      saveData(data);
      res.json(data.candidates[index]);
    } else {
      res.status(404).send('Not found');
    }
  });

  // Notifications
  app.get('/api/notifications', (req, res) => res.json(getData().notifications));
  app.post('/api/notifications', (req, res) => {
    const data = getData();
    const newNotif = { ...req.body, id: Date.now().toString() };
    data.notifications.push(newNotif);
    saveData(data);
    res.json(newNotif);
  });
  app.delete('/api/notifications/:id', (req, res) => {
    const data = getData();
    data.notifications = data.notifications.filter((n: any) => n.id !== req.params.id);
    saveData(data);
    res.json({ success: true });
  });

  // Vacancies
  app.get('/api/vacancies', (req, res) => res.json(getData().vacancies));
  app.post('/api/vacancies', (req, res) => {
    const data = getData();
    data.vacancies.push(req.body);
    saveData(data);
    res.json(req.body);
  });

  // Important Dates
  app.get('/api/dates', (req, res) => res.json(getData().importantDates));
  app.post('/api/dates', (req, res) => {
    const data = getData();
    data.importantDates = req.body;
    saveData(data);
    res.json(data.importantDates);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
