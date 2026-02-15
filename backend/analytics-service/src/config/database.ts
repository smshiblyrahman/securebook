import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGODB_URL || 'mongodb://admin:password@localhost:27017/securebook';
let db: Db;

export async function connectDb(): Promise<Db> {
  if (db) return db;
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db();
  return db;
}

export function getDb(): Db {
  if (!db) throw new Error('DB not connected');
  return db;
}
