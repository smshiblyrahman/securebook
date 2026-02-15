import { Response } from 'express';
import * as notificationService from '../services/notification.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function getNotifications(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const before = req.query.before as string | undefined;
    const list = await notificationService.getForUser(userId, limit, before);
    res.json(list.map((n) => ({ ...n, id: (n as { _id?: string })._id?.toString() })));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get notifications' });
  }
}

export async function markAsRead(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { notificationId } = req.params;
    const ok = await notificationService.markAsRead(notificationId, userId);
    if (!ok) res.status(404).json({ error: 'Not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to mark as read' });
  }
}

export async function markAllAsRead(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const count = await notificationService.markAllAsRead(userId);
    res.json({ count });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to mark all as read' });
  }
}

export async function getUnreadCount(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const count = await notificationService.getUnreadCount(userId);
    res.json({ count });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get unread count' });
  }
}

export async function deleteNotification(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { notificationId } = req.params;
    const ok = await notificationService.deleteNotification(notificationId, userId);
    if (!ok) res.status(404).json({ error: 'Not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to delete' });
  }
}
