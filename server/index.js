import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';

config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', message: 'ComebackOS API running' });
});

// =========================================
// FUTURE SYNC ROUTES (MongoDB integration)
// =========================================

// User sync
app.post('/api/sync/user', async (req, res) => {
  // TODO: Implement when MongoDB is connected
  res.json({ success: true, message: 'Local-first mode. Sync not yet configured.' });
});

// Tasks sync
app.post('/api/sync/tasks', async (req, res) => {
  res.json({ success: true, message: 'Local-first mode. Sync not yet configured.' });
});

// DSA problems sync
app.post('/api/sync/dsa', async (req, res) => {
  res.json({ success: true, message: 'Local-first mode. Sync not yet configured.' });
});

// Habits sync
app.post('/api/sync/habits', async (req, res) => {
  res.json({ success: true, message: 'Local-first mode. Sync not yet configured.' });
});

// Motivational quotes API
app.get('/api/quotes/random', (req, res) => {
  const quotes = [
    { text: "Your future self is watching. Make them proud.", author: "ComebackOS" },
    { text: "Small consistency beats motivation every single day.", author: "ComebackOS" },
    { text: "The comeback is always stronger than the setback.", author: "Unknown" },
    { text: "Don't wish for it. Work for it.", author: "Unknown" },
    { text: "One day or day one. You decide.", author: "Unknown" },
  ];
  res.json(quotes[Math.floor(Math.random() * quotes.length)]);
});

// Push notification subscription (VAPID keys needed for production)
app.post('/api/push/subscribe', (req, res) => {
  // TODO: Store push subscription for server-sent notifications
  // Requires VAPID keys: npm install web-push
  res.json({ success: true, message: 'Push subscription received (not yet stored — configure VAPID keys)' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 ComebackOS API running at http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`\n💡 This is a local-first app. Backend is ready for future MongoDB sync.\n`);
});

export default app;
