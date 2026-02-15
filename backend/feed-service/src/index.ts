import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { getFeed } from './services/feed.service';

const app = express();
const PORT = parseInt(process.env.PORT || '3003', 10);
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

interface JwtPayload {
  userId: string;
  email: string;
}

const authMiddleware = (req: express.Request & { user?: JwtPayload }, res: express.Response, next: express.NextFunction) => {
  const auth = req.headers.authorization;
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'feed-service', timestamp: new Date().toISOString() });
});

app.get('/api/feed', authMiddleware, async (req, res) => {
  try {
    const userId = (req as express.Request & { user?: JwtPayload }).user?.userId;
    const token = req.headers.authorization;
    if (!userId || !token) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const page = parseInt(String(req.query.page)) || 1;
    const limit = Math.min(parseInt(String(req.query.limit)) || 20, 50);
    const result = await getFeed(userId, token, page, limit);
    res.json(result);
  } catch (e) {
    console.error(e);
    res.json({ posts: [], hasMore: false });
  }
});

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));
app.listen(PORT, () => console.log(`Feed service on ${PORT}`));
