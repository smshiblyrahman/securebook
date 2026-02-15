import { Response } from 'express';
import * as friendService from '../services/friend.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function sendFriendRequest(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { friendId } = req.body as { friendId?: string };
    if (!friendId) {
      res.status(400).json({ error: 'friendId required' });
      return;
    }
    await friendService.sendFriendRequest(userId, friendId);
    res.status(201).json({ message: 'Friend request sent' });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to send request';
    res.status(400).json({ error: msg });
  }
}

export async function acceptFriendRequest(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const friendId = req.params.friendId;
    if (!friendId) {
      res.status(400).json({ error: 'friendId required' });
      return;
    }
    await friendService.acceptFriendRequest(userId, friendId);
    res.json({ message: 'Friend request accepted' });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to accept';
    res.status(400).json({ error: msg });
  }
}

export async function rejectFriendRequest(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const friendId = req.params.friendId;
    await friendService.rejectFriendRequest(userId, friendId);
    res.json({ message: 'Friend request rejected' });
  } catch {
    res.status(500).json({ error: 'Failed to reject' });
  }
}

export async function removeFriend(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const friendId = req.params.friendId;
    await friendService.removeFriend(userId, friendId);
    res.json({ message: 'Friend removed' });
  } catch {
    res.status(500).json({ error: 'Failed to remove friend' });
  }
}

export async function blockUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const { blockedId } = req.body as { blockedId?: string };
    if (!blockedId) {
      res.status(400).json({ error: 'blockedId required' });
      return;
    }
    await friendService.blockUser(userId, blockedId);
    res.status(201).json({ message: 'User blocked' });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to block';
    res.status(400).json({ error: msg });
  }
}

export async function unblockUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const blockedId = req.params.blockedId;
    await friendService.unblockUser(userId, blockedId);
    res.json({ message: 'User unblocked' });
  } catch {
    res.status(500).json({ error: 'Failed to unblock' });
  }
}

export async function getFriends(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const friends = await friendService.getFriends(userId);
    res.json(friends);
  } catch {
    res.status(500).json({ error: 'Failed to get friends' });
  }
}

export async function getFriendRequests(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const requests = await friendService.getFriendRequests(userId);
    res.json(requests);
  } catch {
    res.status(500).json({ error: 'Failed to get friend requests' });
  }
}
