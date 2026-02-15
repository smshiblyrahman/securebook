import { Response } from 'express';
import * as conversationService from '../services/conversation.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function createConversation(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { participantIds, type, name } = req.body as {
      participantIds?: string[];
      type?: 'direct' | 'group';
      name?: string;
    };
    if (!participantIds?.length) {
      res.status(400).json({ error: 'participantIds required' });
      return;
    }
    const all = [...new Set([userId, ...participantIds])];
    const conv = await conversationService.createConversation(
      all,
      type || 'direct',
      name,
      userId
    );
    res.status(201).json({ ...conv, id: (conv as { _id?: string })._id?.toString() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to create conversation' });
  }
}

export async function getConversations(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const list = await conversationService.getConversationsForUser(userId);
    res.json(list.map((c) => ({ ...c, id: (c as { _id?: string })._id?.toString() })));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get conversations' });
  }
}

export async function getConversation(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId } = req.params;
    const conv = await conversationService.getConversationById(conversationId, userId);
    if (!conv) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }
    res.json({ ...conv, id: (conv as { _id?: string })._id?.toString() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get conversation' });
  }
}

export async function addParticipant(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId } = req.params;
    const { participantId } = req.body as { participantId?: string };
    if (!participantId) {
      res.status(400).json({ error: 'participantId required' });
      return;
    }
    const ok = await conversationService.addParticipant(conversationId, userId, participantId);
    if (!ok) res.status(400).json({ error: 'Cannot add participant' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to add participant' });
  }
}

export async function removeParticipant(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId, participantId } = req.params;
    const ok = await conversationService.removeParticipant(conversationId, userId, participantId);
    if (!ok) res.status(400).json({ error: 'Cannot remove participant' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to remove participant' });
  }
}

export async function deleteConversation(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { conversationId } = req.params;
    const ok = await conversationService.deleteConversation(conversationId, userId);
    if (!ok) res.status(404).json({ error: 'Conversation not found' });
    else res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
}
