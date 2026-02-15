import { ObjectId } from 'mongodb';
import { getDb } from '../config/database';
import { v4 as uuidv4 } from 'uuid';

const COLLECTION = 'stories';
const TTL_HOURS = 24;

export interface Story {
  _id?: string;
  userId: string;
  mediaUrl: string;
  mediaType: string;
  caption?: string;
  views: { userId: string; viewedAt: Date }[];
  replies: { userId: string; message: string; createdAt: Date }[];
  createdAt: Date;
  expiresAt: Date;
}

export async function createStory(userId: string, mediaUrl: string, mediaType: string, caption?: string): Promise<Story> {
  const db = getDb();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + TTL_HOURS * 60 * 60 * 1000);
  const doc: Omit<Story, '_id'> = {
    userId,
    mediaUrl,
    mediaType,
    caption,
    views: [],
    replies: [],
    createdAt: now,
    expiresAt,
  };
  const result = await db.collection(COLLECTION).insertOne(doc);
  const inserted = await db.collection(COLLECTION).findOne({ _id: result.insertedId });
  return inserted as unknown as Story;
}

export async function getStoriesForFeed(userIds: string[]): Promise<unknown[]> {
  const db = getDb();
  const now = new Date();
  const list = await db
    .collection(COLLECTION)
    .find({ userId: { $in: userIds }, expiresAt: { $gt: now } })
    .sort({ createdAt: -1 })
    .toArray();
  return list;
}

export async function viewStory(storyId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(storyId), 'views.userId': { $ne: userId } },
    { $push: { views: { userId, viewedAt: new Date() } } }
  );
  return result.modifiedCount > 0;
}

export async function deleteStory(storyId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(COLLECTION).deleteOne({
    _id: new ObjectId(storyId),
    userId,
  });
  return result.deletedCount > 0;
}

export async function replyToStory(storyId: string, userId: string, message: string): Promise<void> {
  const db = getDb();
  await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(storyId) },
    { $push: { replies: { userId, message, createdAt: new Date() } } }
  );
}

export async function deleteExpiredStories(): Promise<number> {
  const db = getDb();
  const result = await db.collection(COLLECTION).deleteMany({ expiresAt: { $lte: new Date() } });
  return result.deletedCount;
}
