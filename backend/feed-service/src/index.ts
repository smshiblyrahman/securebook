import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import axios from 'axios';

const app = express();
const PORT = parseInt(process.env.PORT || '3003', 10);
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const POST_SERVICE_URL = process.env.POST_SERVICE_URL || 'http://localhost:3002';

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
    const token = req.headers.authorization;
    const page = parseInt(String(req.query.page)) || 1;
    const limit = Math.min(parseInt(String(req.query.limit)) || 20, 50);
    const response = await axios.get(`${POST_SERVICE_URL}/api/posts`, {
      headers: { Authorization: token },
      timeout: 5000,
    }).catch(() => ({ data: [] }));
    const all = Array.isArray(response.data) ? response.data : [];
    const start = (page - 1) * limit;
    const posts = all.slice(start, start + limit);
    res.json({ posts, hasMore: all.length >= start + limit });
  } catch (e) {
    console.error(e);
    res.json({ posts: [], hasMore: false });
  }
});

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));
app.listen(PORT, () => console.log(`Feed service on ${PORT}`));
