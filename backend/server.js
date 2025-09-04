import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'backend', ts: new Date().toISOString() });
});

app.get('/api/message', (_req, res) => {
  res.json({ message: 'Hello from Node backend via Nginx reverse proxy!' });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
