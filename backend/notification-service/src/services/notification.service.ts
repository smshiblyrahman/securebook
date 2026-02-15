import { ObjectId } from 'mongodb';
import { getDb } from '../config/database';

export interface Notification {
  _id?: string;
  userId: string;
  type: string;
  actorId?: string;
  entityType?: string;
  entityId?: string;
  content: string;
  isRead: boolean;
  createdAt: Date;
}

const COLLECTION = 'notifications';

export async function create(
  userId: string,
  type: string,
  content: string,
  options?: { actorId?: string; entityType?: string; entityId?: string }
): Promise<Notification> {
  const db = getDb();
  const doc: Omit<Notification, '_id'> = {
    userId,
    type,
    content,
    isRead: false,
    createdAt: new Date(),
    ...options,
  };
  const result = await db.collection(COLLECTION).insertOne(doc);
  const inserted = await db.collection(COLLECTION).findOne({ _id: result.insertedId });
  return inserted as unknown as Notification;
}

export async function getForUser(userId: string, limit = 50, before?: string): Promise<Notification[]> {
  const db = getDb();
  const filter: Record<string, unknown> = { userId };
  if (before) filter._id = { $lt: new ObjectId(before) };
  const list = await db
    .collection(COLLECTION)
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
  return list as unknown as Notification[];
}

export async function markAsRead(notificationId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(notificationId), userId },
    { $set: { isRead: true } }
  );
  return result.modifiedCount > 0;
}

export async function markAllAsRead(userId: string): Promise<number> {
  const db = getDb();
  const result = await db.collection(COLLECTION).updateMany(
    { userId, isRead: false },
    { $set: { isRead: true } }
  );
  return result.modifiedCount;
}

export async function getUnreadCount(userId: string): Promise<number> {
  const db = getDb();
  return db.collection(COLLECTION).countDocuments({ userId, isRead: false });
}

export async function deleteNotification(notificationId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(COLLECTION).deleteOne({
    _id: new ObjectId(notificationId),
    userId,
  });
  return result.deletedCount > 0;
}
