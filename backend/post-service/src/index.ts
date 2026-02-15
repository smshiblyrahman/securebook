import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = parseInt(process.env.PORT || '3002', 10);
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://admin:password@localhost:5432/securebook',
  max: 10,
});

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'post-service', timestamp: new Date().toISOString() });
});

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

app.get('/api/posts', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT p.*, u.first_name, u.last_name, u.display_name, u.avatar_url FROM posts p JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC LIMIT 50'
    );
    const posts = result.rows.map((r: Record<string, unknown>) => ({
      id: r.id,
      user_id: r.user_id,
      content: r.content,
      visibility: r.visibility,
      created_at: r.created_at,
      updated_at: r.updated_at,
      author: {
        id: r.user_id,
        first_name: r.first_name,
        last_name: r.last_name,
        display_name: r.display_name,
        avatar_url: r.avatar_url,
      },
      likes_count: 0,
      comments_count: 0,
    }));
    res.json(posts);
  } catch (e) {
    console.error(e);
    res.json([]);
  }
});

app.post('/api/posts', authMiddleware, async (req, res) => {
  try {
    const userId = (req as express.Request & { user?: JwtPayload }).user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { content, visibility } = req.body || {};
    const id = uuidv4();
    await pool.query(
      'INSERT INTO posts (id, user_id, content, visibility) VALUES ($1, $2, $3, $4)',
      [id, userId, content || null, visibility || 'friends']
    );
    const row = await pool.query(
      'SELECT p.*, u.first_name, u.last_name, u.display_name, u.avatar_url FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = $1',
      [id]
    );
    const r = row.rows[0];
    res.status(201).json({
      id: r.id,
      user_id: r.user_id,
      content: r.content,
      visibility: r.visibility,
      created_at: r.created_at,
      updated_at: r.updated_at,
      author: {
        id: r.user_id,
        first_name: r.first_name,
        last_name: r.last_name,
        display_name: r.display_name,
        avatar_url: r.avatar_url,
      },
      likes_count: 0,
      comments_count: 0,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to create post' });
  }
});

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));
app.listen(PORT, () => console.log(`Post service on ${PORT}`));
