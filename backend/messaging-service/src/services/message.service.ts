import { ObjectId } from 'mongodb';
import { getDb } from '../config/database';
import { MESSAGES_COLLECTION, Message } from '../models/Message.model';
import { CONVERSATIONS_COLLECTION } from '../models/Conversation.model';

export async function sendMessage(
  conversationId: string,
  senderId: string,
  content: string,
  type: Message['type'] = 'text'
): Promise<Message> {
  const db = getDb();
  const msg: Omit<Message, '_id'> = {
    conversationId,
    senderId,
    content,
    type,
    readBy: [senderId],
    createdAt: new Date(),
  };
  const result = await db.collection(MESSAGES_COLLECTION).insertOne(msg);
  const inserted = await db.collection(MESSAGES_COLLECTION).findOne({ _id: result.insertedId });
  await db.collection(CONVERSATIONS_COLLECTION).updateOne(
    { _id: new ObjectId(conversationId) },
    { $set: { updatedAt: new Date() } }
  );
  return inserted as unknown as Message;
}

export async function getMessages(
  conversationId: string,
  limit = 50,
  before?: string
): Promise<Message[]> {
  const db = getDb();
  const filter: Record<string, unknown> = { conversationId, deletedAt: { $exists: false } };
  if (before) filter._id = { $lt: new ObjectId(before) };
  const cursor = db
    .collection(MESSAGES_COLLECTION)
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(limit);
  const list = await cursor.toArray();
  return list.reverse() as Message[];
}

export async function markAsRead(conversationId: string, userId: string, messageIds?: string[]): Promise<void> {
  const db = getDb();
  const filter: Record<string, unknown> = { conversationId, senderId: { $ne: userId } };
  if (messageIds?.length) filter._id = { $in: messageIds.map((id) => new ObjectId(id)) };
  await db.collection(MESSAGES_COLLECTION).updateMany(filter, { $addToSet: { readBy: userId } });
}

export async function deleteMessage(messageId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(MESSAGES_COLLECTION).updateOne(
    { _id: new ObjectId(messageId), senderId: userId },
    { $set: { deletedAt: new Date(), content: '' } }
  );
  return result.modifiedCount > 0;
}

export async function editMessage(messageId: string, userId: string, content: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(MESSAGES_COLLECTION).updateOne(
    { _id: new ObjectId(messageId), senderId: userId },
    { $set: { content, updatedAt: new Date() } }
  );
  return result.modifiedCount > 0;
}
