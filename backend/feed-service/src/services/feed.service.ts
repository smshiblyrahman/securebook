import axios from 'axios';
import Redis from 'ioredis';
import { rankPosts } from '../algorithms/feedRanking.algorithm';

const POST_SERVICE_URL = process.env.POST_SERVICE_URL || 'http://localhost:3002';
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const CACHE_TTL = 300;
let redis: Redis | null = null;

try {
  redis = new Redis(REDIS_URL);
  redis.on('error', () => { redis = null; });
} catch { redis = null; }

export async function getFeed(
  userId: string,
  token: string,
  page: number,
  limit: number
): Promise<{ posts: unknown[]; hasMore: boolean }> {
  const cacheKey = `feed:${userId}:${page}:${limit}`;
  if (redis) {
    const cached = await redis.get(cacheKey);
    if (cached) try { return JSON.parse(cached) as { posts: unknown[]; hasMore: boolean }; } catch { /* ignore */ }
  }
  const response = await axios.get(`${POST_SERVICE_URL}/api/posts`, { headers: { Authorization: token }, timeout: 5000 }).catch(() => ({ data: [] }));
  const all = Array.isArray(response.data) ? response.data : [];
  const forRanking = all.map((p: { id: string; created_at: string; likes_count?: number; comments_count?: number }) => ({
    id: p.id, createdAt: p.created_at, likesCount: p.likes_count, commentsCount: p.comments_count, relationshipScore: 0.5, relevanceScore: 0.5, ...p
  }));
  const ranked = rankPosts(forRanking);
  const start = (page - 1) * limit;
  const posts = ranked.slice(start, start + limit);
  const hasMore = ranked.length >= start + limit;
  const result = { posts, hasMore };
  if (redis && page === 1) await redis.setex(cacheKey, CACHE_TTL, JSON.stringify(result));
  return result;
}
