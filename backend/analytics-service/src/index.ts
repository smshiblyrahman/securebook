import express from 'express';
import cors from 'cors';
import { connectDb } from './config/database';
import { startEventConsumer } from './consumers/event.consumer';
import { authMiddleware } from './middleware/auth.middleware';
import * as ctrl from './controllers/analytics.controller';

const app = express();
const PORT = parseInt(process.env.PORT || '3009', 10);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'analytics-service', timestamp: new Date().toISOString() });
});

app.post('/api/analytics/track', authMiddleware, ctrl.trackEvent);
app.get('/api/analytics/metrics', authMiddleware, ctrl.getMetrics);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

async function main() {
  await connectDb();
  await startEventConsumer();
  app.listen(PORT, () => console.log(`Analytics service on ${PORT}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
