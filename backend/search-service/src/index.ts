import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth.middleware';
import * as searchController from './controllers/search.controller';

const app = express();
const PORT = parseInt(process.env.PORT || '3008', 10);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'search-service', timestamp: new Date().toISOString() });
});

app.get('/api/search/users', authMiddleware, searchController.searchUsers);
app.get('/api/search/posts', authMiddleware, searchController.searchPosts);
app.get('/api/search/suggestions', authMiddleware, searchController.getSuggestions);

app.use((_req, res) => res.status(404).json({ error: 'Not Found' }));

app.listen(PORT, () => console.log(`Search service on ${PORT}`));
