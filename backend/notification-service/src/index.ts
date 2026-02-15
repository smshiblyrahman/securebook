import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDb } from './config/database';
import { attachNotificationSocket } from './socket/notification.socket';
import { startNotificationConsumer } from './consumers/notification.consumer';
import notificationRoutes from './routes';

const app = express();
const httpServer = createServer(app);
const PORT = parseInt(process.env.PORT || '3005', 10);

const io = new Server(httpServer, { cors: { origin: true }, path: '/socket.io' });
attachNotificationSocket(io);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'notification-service', timestamp: new Date().toISOString() });
});

app.use('/api/notifications', notificationRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

async function main() {
  await connectDb();
  await startNotificationConsumer();
  httpServer.listen(PORT, () => console.log(`Notification service on ${PORT}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
