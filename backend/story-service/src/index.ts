import express from 'express';
import cors from 'cors';
import { connectDb } from './config/database';
import { startCleanupCron } from './services/cleanup.service';
import { authMiddleware } from './middleware/auth.middleware';
import * as ctrl from './controllers/story.controller';

const app = express();
const PORT = parseInt(process.env.PORT || '3010', 10);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'story-service', timestamp: new Date().toISOString() });
});

app.post('/api/stories', authMiddleware, ctrl.createStory);
app.get('/api/stories', authMiddleware, ctrl.getStories);
app.post('/api/stories/:storyId/view', authMiddleware, ctrl.viewStory);
app.delete('/api/stories/:storyId', authMiddleware, ctrl.deleteStory);
app.post('/api/stories/:storyId/reply', authMiddleware, ctrl.replyToStory);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

async function main() {
  await connectDb();
  startCleanupCron();
  app.listen(PORT, () => console.log(`Story service on ${PORT}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
