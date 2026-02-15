export interface Message {
  _id?: string;
  conversationId: string;
  senderId: string;
  content: string;
  encryptedContent?: string;
  type: 'text' | 'image' | 'file';
  readBy: string[];
  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

export const MESSAGES_COLLECTION = 'messages';
