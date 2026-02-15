import { pool } from '../config/database';
import { User, UserPublic, toPublicUser } from '../models/User.model';

export async function getById(userId: string): Promise<User | null> {
  const result = await pool.query('SELECT * FROM users WHERE id = $1 AND is_active = true', [userId]);
  return result.rows[0] as User ?? null;
}

export async function getPublicById(userId: string): Promise<UserPublic | null> {
  const user = await getById(userId);
  return user ? toPublicUser(user) : null;
}

export async function updateProfile(
  userId: string,
  updates: Partial<Pick<User, 'first_name' | 'last_name' | 'display_name' | 'bio' | 'location' | 'website' | 'date_of_birth' | 'gender'>>
): Promise<User | null> {
  const fields: string[] = [];
  const values: unknown[] = [];
  let i = 1;
  if (updates.first_name !== undefined) { fields.push(`first_name = $${i++}`); values.push(updates.first_name); }
  if (updates.last_name !== undefined) { fields.push(`last_name = $${i++}`); values.push(updates.last_name); }
  if (updates.display_name !== undefined) { fields.push(`display_name = $${i++}`); values.push(updates.display_name); }
  if (updates.bio !== undefined) { fields.push(`bio = $${i++}`); values.push(updates.bio); }
  if (updates.location !== undefined) { fields.push(`location = $${i++}`); values.push(updates.location); }
  if (updates.website !== undefined) { fields.push(`website = $${i++}`); values.push(updates.website); }
  if (updates.date_of_birth !== undefined) { fields.push(`date_of_birth = $${i++}`); values.push(updates.date_of_birth); }
  if (updates.gender !== undefined) { fields.push(`gender = $${i++}`); values.push(updates.gender); }
  if (fields.length === 0) return getById(userId);
  values.push(userId);
  await pool.query(
    `UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${i}`,
    values
  );
  return getById(userId);
}

export async function updateAvatar(userId: string, avatarUrl: string): Promise<User | null> {
  await pool.query('UPDATE users SET avatar_url = $1, updated_at = NOW() WHERE id = $2', [avatarUrl, userId]);
  return getById(userId);
}

export async function updateCover(userId: string, coverUrl: string): Promise<User | null> {
  await pool.query('UPDATE users SET cover_url = $1, updated_at = NOW() WHERE id = $2', [coverUrl, userId]);
  return getById(userId);
}

export async function searchUsers(query: string, limit = 20): Promise<UserPublic[]> {
  const q = `%${query}%`;
  const result = await pool.query(
    `SELECT * FROM users WHERE is_active = true
     AND (LOWER(first_name) LIKE LOWER($1) OR LOWER(last_name) LIKE LOWER($1) OR LOWER(display_name) LIKE LOWER($1) OR LOWER(email) LIKE LOWER($1))
     LIMIT $2`,
    [q, limit]
  );
  return result.rows.map((r: User) => toPublicUser(r));
}
