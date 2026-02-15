import { ObjectId } from 'mongodb';
import { getDb } from '../config/database';
import { Conversation, CONVERSATIONS_COLLECTION } from '../models/Conversation.model';

export async function createConversation(
  participantIds: string[],
  type: 'direct' | 'group' = 'direct',
  name?: string,
  createdBy?: string
): Promise<Conversation> {
  const db = getDb();
  const existing =
    type === 'direct' &&
    (await db.collection(CONVERSATIONS_COLLECTION).findOne({
      type: 'direct',
      participants: { $all: participantIds, $size: participantIds.length },
    }));
  if (existing) return existing as Conversation;
  const doc: Omit<Conversation, '_id'> = {
    type,
    participants: [...participantIds],
    name,
    createdBy,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const result = await db.collection(CONVERSATIONS_COLLECTION).insertOne(doc);
  const inserted = await db.collection(CONVERSATIONS_COLLECTION).findOne({ _id: result.insertedId });
  return inserted as unknown as Conversation;
}

export async function getConversationsForUser(userId: string): Promise<Conversation[]> {
  const db = getDb();
  const list = await db
    .collection(CONVERSATIONS_COLLECTION)
    .find({ participants: userId })
    .sort({ updatedAt: -1 })
    .toArray();
  return list as unknown as Conversation[];
}

export async function getConversationById(conversationId: string, userId: string): Promise<Conversation | null> {
  const db = getDb();
  const doc = await db.collection(CONVERSATIONS_COLLECTION).findOne({
    _id: new ObjectId(conversationId),
    participants: userId,
  });
  return doc as unknown as Conversation | null;
}

export async function addParticipant(conversationId: string, userId: string, newParticipantId: string): Promise<boolean> {
  const conv = await getConversationById(conversationId, userId);
  if (!conv || conv.type !== 'group') return false;
  const db = getDb();
  const result = await db.collection(CONVERSATIONS_COLLECTION).updateOne(
    { _id: new ObjectId(conversationId) },
    { $addToSet: { participants: newParticipantId }, $set: { updatedAt: new Date() } }
  );
  return result.modifiedCount > 0;
}

export async function removeParticipant(conversationId: string, userId: string, participantId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(CONVERSATIONS_COLLECTION).updateOne(
    { _id: new ObjectId(conversationId), participants: userId },
    { $pull: { participants: participantId }, $set: { updatedAt: new Date() } }
  );
  return result.modifiedCount > 0;
}

export async function deleteConversation(conversationId: string, userId: string): Promise<boolean> {
  const db = getDb();
  const result = await db.collection(CONVERSATIONS_COLLECTION).deleteOne({
    _id: new ObjectId(conversationId),
    participants: userId,
  });
  return result.deletedCount > 0;
}
