import { pool } from '../config/database';
import { FriendshipStatus } from '../models/Friendship.model';

export async function sendFriendRequest(userId: string, friendId: string): Promise<void> {
  if (userId === friendId) throw new Error('Cannot send request to yourself');
  const existing = await pool.query(
    'SELECT id FROM friendships WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)',
    [userId, friendId]
  );
  if (existing.rows.length > 0) throw new Error('Friend request already exists');
  const blocked = await pool.query('SELECT id FROM blocked_users WHERE (blocker_id = $1 AND blocked_id = $2) OR (blocker_id = $2 AND blocked_id = $1)', [userId, friendId]);
  if (blocked.rows.length > 0) throw new Error('Cannot send request');
  await pool.query(
    'INSERT INTO friendships (user_id, friend_id, status) VALUES ($1, $2, $3)',
    [userId, friendId, 'pending']
  );
}

export async function acceptFriendRequest(userId: string, friendId: string): Promise<void> {
  const row = await pool.query(
    'SELECT id FROM friendships WHERE user_id = $1 AND friend_id = $2 AND status = $3',
    [friendId, userId, 'pending']
  );
  if (row.rows.length === 0) throw new Error('No pending request found');
  await pool.query(
    'UPDATE friendships SET status = $1, responded_at = NOW(), updated_at = NOW() WHERE user_id = $2 AND friend_id = $3',
    ['accepted', friendId, userId]
  );
}

export async function rejectFriendRequest(userId: string, friendId: string): Promise<void> {
  await pool.query(
    'UPDATE friendships SET status = $1, responded_at = NOW(), updated_at = NOW() WHERE user_id = $2 AND friend_id = $3 AND status = $4',
    ['rejected', friendId, userId, 'pending']
  );
}

export async function removeFriend(userId: string, friendId: string): Promise<void> {
  await pool.query(
    'DELETE FROM friendships WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)',
    [userId, friendId]
  );
}

export async function blockUser(blockerId: string, blockedId: string): Promise<void> {
  if (blockerId === blockedId) throw new Error('Cannot block yourself');
  await removeFriend(blockerId, blockedId);
  await pool.query(
    'INSERT INTO blocked_users (blocker_id, blocked_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [blockerId, blockedId]
  );
}

export async function unblockUser(blockerId: string, blockedId: string): Promise<void> {
  await pool.query('DELETE FROM blocked_users WHERE blocker_id = $1 AND blocked_id = $2', [blockerId, blockedId]);
}

export async function getFriends(userId: string): Promise<{ id: string; first_name: string; last_name: string; display_name: string | null; avatar_url: string | null }[]> {
  const result = await pool.query(
    `SELECT u.id, u.first_name, u.last_name, u.display_name, u.avatar_url
     FROM users u
     INNER JOIN friendships f ON (f.friend_id = u.id AND f.user_id = $1) OR (f.user_id = u.id AND f.friend_id = $1)
     WHERE f.status = $2 AND u.is_active = true`,
    [userId, 'accepted']
  );
  return result.rows;
}

export async function getFriendRequests(userId: string): Promise<{ id: string; first_name: string; last_name: string; display_name: string | null; avatar_url: string | null; requested_at: Date }[]> {
  const result = await pool.query(
    `SELECT u.id, u.first_name, u.last_name, u.display_name, u.avatar_url, f.requested_at
     FROM friendships f
     JOIN users u ON u.id = f.user_id
     WHERE f.friend_id = $1 AND f.status = $2 AND u.is_active = true
     ORDER BY f.requested_at DESC`,
    [userId, 'pending']
  );
  return result.rows;
}
