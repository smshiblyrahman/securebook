import { Response } from 'express';
import * as searchService from '../services/search.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function searchUsers(req: AuthRequest, res: Response): Promise<void> {
  try {
    const q = (req.query.q as string) || '';
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
    const users = await searchService.searchUsers(q, limit);
    res.json(users);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Search failed' });
  }
}

export async function searchPosts(req: AuthRequest, res: Response): Promise<void> {
  try {
    const q = (req.query.q as string) || '';
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
    const posts = await searchService.searchPosts(q, limit);
    res.json(posts);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Search failed' });
  }
}

export async function getSuggestions(req: AuthRequest, res: Response): Promise<void> {
  try {
    const q = (req.query.q as string) || '';
    const limit = Math.min(parseInt(req.query.limit as string) || 10, 20);
    const result = await searchService.getSearchSuggestions(q, limit);
    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Suggestions failed' });
  }
}
