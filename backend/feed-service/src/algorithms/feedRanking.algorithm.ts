/**
 * Feed ranking score:
 * Score = (Engagement * 0.4) + (Recency * 0.3) + (Relationship * 0.2) + (Relevance * 0.1)
 * All factors normalized to 0-1 where higher is better.
 */
export interface PostForRanking {
  id: string;
  createdAt: Date | string;
  likesCount?: number;
  commentsCount?: number;
  sharesCount?: number;
  relationshipScore?: number;
  relevanceScore?: number;
}

const ENGAGEMENT_WEIGHT = 0.4;
const RECENCY_WEIGHT = 0.3;
const RELATIONSHIP_WEIGHT = 0.2;
const RELEVANCE_WEIGHT = 0.1;

function engagementScore(post: PostForRanking): number {
  const likes = post.likesCount ?? 0;
  const comments = post.commentsCount ?? 0;
  const shares = post.sharesCount ?? 0;
  const total = likes + comments * 2 + shares * 3;
  return Math.min(1, total / 50);
}

function recencyScore(createdAt: Date | string): number {
  const created = typeof createdAt === 'string' ? new Date(createdAt) : createdAt;
  const hoursAgo = (Date.now() - created.getTime()) / (1000 * 60 * 60);
  if (hoursAgo <= 1) return 1;
  if (hoursAgo <= 24) return 0.8;
  if (hoursAgo <= 72) return 0.5;
  if (hoursAgo <= 168) return 0.2;
  return 0.1;
}

export function rankPosts(posts: PostForRanking[]): PostForRanking[] {
  return [...posts].sort((a, b) => {
    const scoreA =
      engagementScore(a) * ENGAGEMENT_WEIGHT +
      recencyScore(a.createdAt) * RECENCY_WEIGHT +
      (a.relationshipScore ?? 0.5) * RELATIONSHIP_WEIGHT +
      (a.relevanceScore ?? 0.5) * RELEVANCE_WEIGHT;
    const scoreB =
      engagementScore(b) * ENGAGEMENT_WEIGHT +
      recencyScore(b.createdAt) * RECENCY_WEIGHT +
      (b.relationshipScore ?? 0.5) * RELATIONSHIP_WEIGHT +
      (b.relevanceScore ?? 0.5) * RELEVANCE_WEIGHT;
    return scoreB - scoreA;
  });
}
