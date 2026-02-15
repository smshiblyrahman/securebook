import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDb } from './config/database';
import { connectRabbitMQ } from './services/rabbitmq.service';
import { attachMessagingSocket } from './socket/messaging.socket';
import messageRoutes from './routes';

const app = express();
const httpServer = createServer(app);
const PORT = parseInt(process.env.PORT || '3004', 10);

const io = new Server(httpServer, {
  cors: { origin: true },
  path: '/socket.io',
});
attachMessagingSocket(io);
(app as unknown as { io: Server }).io = io;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'messaging-service', timestamp: new Date().toISOString() });
});

app.use('/api/messages', messageRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));
app.use((err: Error, _req: express.Request, res: express.Response) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

async function main() {
  await connectDb();
  try {
    await connectRabbitMQ();
  } catch (e) {
    console.warn('RabbitMQ not available:', (e as Error).message);
  }
  httpServer.listen(PORT, () => {
    console.log(`Messaging service on ${PORT}`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
