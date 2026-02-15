import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://admin:password@localhost:5432/securebook',
  max: 10,
});

export async function searchUsers(query: string, limit = 20): Promise<unknown[]> {
  if (!query?.trim()) return [];
  const q = `%${query.trim()}%`;
  const result = await pool.query(
    `SELECT id, first_name, last_name, display_name, avatar_url, created_at
     FROM users WHERE is_active = true
     AND (first_name ILIKE $1 OR last_name ILIKE $1 OR display_name ILIKE $1 OR email ILIKE $1)
     LIMIT $2`,
    [q, limit]
  );
  return result.rows;
}

export async function searchPosts(query: string, limit = 20): Promise<unknown[]> {
  if (!query?.trim()) return [];
  const q = `%${query.trim()}%`;
  const result = await pool.query(
    `SELECT p.id, p.user_id, p.content, p.visibility, p.created_at,
            u.first_name, u.last_name, u.display_name, u.avatar_url
     FROM posts p JOIN users u ON p.user_id = u.id
     WHERE p.content ILIKE $1 ORDER BY p.created_at DESC LIMIT $2`,
    [q, limit]
  );
  return result.rows;
}

export async function getSearchSuggestions(partial: string, limit = 10): Promise<{ users: unknown[] }> {
  const users = await searchUsers(partial, limit);
  return { users };
}
