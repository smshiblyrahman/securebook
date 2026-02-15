import { pool } from '../config/database';
import { v4 as uuidv4 } from 'uuid';

export async function createCall(initiatorId: string, type: 'audio' | 'video'): Promise<{ id: string }> {
  const id = uuidv4();
  await pool.query(
    'INSERT INTO calls (id, initiator_id, type, status) VALUES ($1, $2, $3, $4)',
    [id, initiatorId, type, 'ringing']
  );
  await pool.query('INSERT INTO call_participants (call_id, user_id) VALUES ($1, $2)', [id, initiatorId]);
  return { id };
}

export async function updateCallStatus(
  callId: string,
  status: 'active' | 'ended' | 'missed'
): Promise<boolean> {
  const updates: string[] = ['status = $2'];
  const values: unknown[] = [callId, status];
  if (status === 'active') {
    updates.push('started_at = COALESCE(started_at, NOW())');
  }
  if (status === 'ended' || status === 'missed') {
    updates.push('ended_at = NOW()');
  }
  const result = await pool.query(
    `UPDATE calls SET ${updates.join(', ')} WHERE id = $1`,
    values
  );
  return result.rowCount > 0;
}

export async function addParticipant(callId: string, userId: string): Promise<void> {
  await pool.query(
    'INSERT INTO call_participants (call_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [callId, userId]
  );
}

export async function leaveCall(callId: string, userId: string): Promise<void> {
  await pool.query(
    'UPDATE call_participants SET left_at = NOW() WHERE call_id = $1 AND user_id = $2',
    [callId, userId]
  );
}

export async function getCallHistory(userId: string, limit = 50): Promise<unknown[]> {
  const result = await pool.query(
    `SELECT c.id, c.initiator_id, c.type, c.status, c.started_at, c.ended_at, c.created_at
     FROM calls c
     INNER JOIN call_participants cp ON cp.call_id = c.id AND cp.user_id = $1
     ORDER BY c.created_at DESC
     LIMIT $2`,
    [userId, limit]
  );
  return result.rows;
}
