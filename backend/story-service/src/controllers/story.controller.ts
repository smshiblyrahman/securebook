import { Response } from 'express';
import * as storyService from '../services/story.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function createStory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { mediaUrl, mediaType, caption } = req.body as { mediaUrl?: string; mediaType?: string; caption?: string };
    if (!mediaUrl || !mediaType) {
      res.status(400).json({ error: 'mediaUrl and mediaType required' });
      return;
    }
    const story = await storyService.createStory(userId, mediaUrl, mediaType, caption);
    res.status(201).json({ ...story, id: (story as { _id?: string })._id?.toString() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to create story' });
  }
}

export async function getStories(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const friendIds = (req.query.friendIds as string)?.split(',').filter(Boolean) || [userId];
    const list = await storyService.getStoriesForFeed([...new Set([userId, ...friendIds])]);
    res.json(list.map((s: { _id?: string }) => ({ ...s, id: s._id?.toString() })));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get stories' });
  }
}

export async function viewStory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { storyId } = req.params;
    await storyService.viewStory(storyId, userId);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to view story' });
  }
}

export async function deleteStory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { storyId } = req.params;
    const ok = await storyService.deleteStory(storyId, userId);
    if (!ok) res.status(404).json({ error: 'Not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

export async function replyToStory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { storyId } = req.params;
    const { message } = req.body as { message?: string };
    if (!message) {
      res.status(400).json({ error: 'message required' });
      return;
    }
    await storyService.replyToStory(storyId, userId, message);
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to reply' });
  }
}
