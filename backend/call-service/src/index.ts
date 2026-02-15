import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { pool } from './config/database';
import { attachSignalingSocket } from './socket/signaling.socket';
import { authMiddleware } from './middleware/auth.middleware';
import * as callController from './controllers/call.controller';

const app = express();
const httpServer = createServer(app);
const PORT = parseInt(process.env.PORT || '3006', 10);

const io = new Server(httpServer, { cors: { origin: true }, path: '/socket.io' });
attachSignalingSocket(io);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'call-service', timestamp: new Date().toISOString() });
});

app.post('/api/calls', authMiddleware, callController.initiateCall);
app.get('/api/calls/history', authMiddleware, callController.getCallHistory);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

async function main() {
  try {
    await pool.query('SELECT 1');
  } catch (e) {
    console.warn('Postgres not available:', (e as Error).message);
  }
  httpServer.listen(PORT, () => console.log(`Call service on ${PORT}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
