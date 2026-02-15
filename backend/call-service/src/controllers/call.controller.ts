import { Response } from 'express';
import * as callService from '../services/call.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function initiateCall(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { type } = req.body as { type?: 'audio' | 'video' };
    const { id } = await callService.createCall(userId, type || 'video');
    res.status(201).json({ callId: id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to initiate call' });
  }
}

export async function getCallHistory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const history = await callService.getCallHistory(userId, limit);
    res.json(history);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get call history' });
  }
}
