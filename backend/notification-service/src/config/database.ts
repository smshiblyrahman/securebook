import { MongoClient, Db } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URL || 'mongodb://admin:password@localhost:27017/securebook';
let client: MongoClient;
let db: Db;

export async function connectDb(): Promise<Db> {
  if (db) return db;
  client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db();
  return db;
}

export function getDb(): Db {
  if (!db) throw new Error('Database not connected');
  return db;
}
