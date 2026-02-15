import { getDb } from '../config/database';

export async function trackEvent(
  userId: string,
  eventType: string,
  payload?: Record<string, unknown>
): Promise<void> {
  const db = getDb();
  await db.collection('analytics_events').insertOne({
    userId,
    eventType,
    payload: payload || {},
    createdAt: new Date(),
  });
}

export async function getEngagementMetrics(userId: string, days = 30): Promise<unknown> {
  const db = getDb();
  const since = new Date();
  since.setDate(since.getDate() - days);
  const results = await db
    .collection('analytics_events')
    .aggregate([
      { $match: { userId, createdAt: { $gte: since } } },
      { $group: { _id: '$eventType', count: { $sum: 1 } } },
    ])
    .toArray();
  return { byType: results };
}
