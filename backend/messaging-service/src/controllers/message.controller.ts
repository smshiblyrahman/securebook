import { Response } from 'express';
import * as messageService from '../services/message.service';
import * as conversationService from '../services/conversation.service';
import * as rabbitmqService from '../services/rabbitmq.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function sendMessage(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId, content, type } = req.body as { conversationId?: string; content?: string; type?: string };
    if (!conversationId || !content) {
      res.status(400).json({ error: 'conversationId and content required' });
      return;
    }
    const conv = await conversationService.getConversationById(conversationId, userId);
    if (!conv) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }
    const msg = await messageService.sendMessage(
      conversationId,
      userId,
      content,
      (type as 'text' | 'image' | 'file') || 'text'
    );
    const recipientIds = conv.participants.filter((p) => p !== userId);
    await rabbitmqService.publishMessageNotification({
      conversationId,
      senderId: userId,
      recipientIds,
      messageId: (msg as { _id?: string })._id?.toString() || '',
    });
    res.status(201).json({ ...msg, id: (msg as { _id?: string })._id?.toString() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to send message' });
  }
}

export async function getMessages(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId } = req.params;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const before = req.query.before as string | undefined;
    const conv = await conversationService.getConversationById(conversationId, userId);
    if (!conv) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }
    const messages = await messageService.getMessages(conversationId, limit, before);
    res.json(messages.map((m) => ({ ...m, id: (m as { _id?: string })._id?.toString() })));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get messages' });
  }
}

export async function markAsRead(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId } = req.params;
    const { messageIds } = req.body as { messageIds?: string[] };
    await messageService.markAsRead(conversationId, userId, messageIds);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to mark as read' });
  }
}

export async function deleteMessage(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { messageId } = req.params;
    const ok = await messageService.deleteMessage(messageId, userId);
    if (!ok) res.status(404).json({ error: 'Message not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to delete message' });
  }
}

export async function editMessage(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { messageId } = req.params;
    const { content } = req.body as { content?: string };
    if (!content) {
      res.status(400).json({ error: 'content required' });
      return;
    }
    const ok = await messageService.editMessage(messageId, userId, content);
    if (!ok) res.status(404).json({ error: 'Message not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to edit message' });
  }
}
