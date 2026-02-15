export interface Conversation {
  _id?: string;
  type: 'direct' | 'group';
  participants: string[];
  name?: string;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const CONVERSATIONS_COLLECTION = 'conversations';
