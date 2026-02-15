import { Response } from 'express';
import * as analyticsService from '../services/analytics.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function trackEvent(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { eventType, payload } = req.body as { eventType?: string; payload?: Record<string, unknown> };
    if (!eventType) {
      res.status(400).json({ error: 'eventType required' });
      return;
    }
    await analyticsService.trackEvent(userId, eventType, payload);
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Track failed' });
  }
}

export async function getMetrics(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const days = Math.min(parseInt(req.query.days as string) || 30, 90);
    const metrics = await analyticsService.getEngagementMetrics(userId, days);
    res.json(metrics);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get metrics' });
  }
}
