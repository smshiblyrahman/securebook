import { Response } from 'express';
import * as userService from '../services/user.service';
import { toPublicUser } from '../models/User.model';
import { AuthRequest } from '../middleware/auth.middleware';
import { z } from 'zod';

const updateProfileSchema = z.object({
  first_name: z.string().min(1).max(100).optional(),
  last_name: z.string().min(1).max(100).optional(),
  display_name: z.string().max(200).nullable().optional(),
  bio: z.string().max(500).nullable().optional(),
  location: z.string().max(255).nullable().optional(),
  website: z.string().url().max(500).nullable().optional(),
  date_of_birth: z.string().nullable().optional(),
  gender: z.string().max(20).nullable().optional(),
});

export async function getProfile(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = (req.params.userId || req.user?.userId) as string;
    if (!userId) {
      res.status(400).json({ error: 'User ID required' });
      return;
    }
    const user = await userService.getById(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(req.user?.userId === userId ? user : toPublicUser(user));
  } catch {
    res.status(500).json({ error: 'Failed to get profile' });
  }
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
      return;
    }
    const data = parsed.data as Record<string, unknown>;
    if (data.date_of_birth) data.date_of_birth = new Date(data.date_of_birth as string);
    const user = await userService.updateProfile(userId, data as Parameters<typeof userService.updateProfile>[1]);
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to update profile' });
  }
}

export async function uploadAvatar(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { avatarUrl } = req.body as { avatarUrl?: string };
    if (!avatarUrl) {
      res.status(400).json({ error: 'avatarUrl required' });
      return;
    }
    const user = await userService.updateAvatar(userId, avatarUrl);
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to update avatar' });
  }
}

export async function uploadCover(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { coverUrl } = req.body as { coverUrl?: string };
    if (!coverUrl) {
      res.status(400).json({ error: 'coverUrl required' });
      return;
    }
    const user = await userService.updateCover(userId, coverUrl);
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to update cover' });
  }
}

export async function searchUsers(req: AuthRequest, res: Response): Promise<void> {
  try {
    const q = (req.query.q as string) || '';
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
    const users = await userService.searchUsers(q, limit);
    res.json(users);
  } catch {
    res.status(500).json({ error: 'Search failed' });
  }
}

export async function getUserById(req: AuthRequest, res: Response): Promise<void> {
  try {
    const user = await userService.getPublicById(req.params.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to get user' });
  }
}
