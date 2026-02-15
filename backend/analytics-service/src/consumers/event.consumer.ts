import amqp from 'amqplib';
import { getDb } from '../config/database';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://admin:password@localhost:5672';
const EXCHANGE = 'securebook.events';

export async function startEventConsumer(): Promise<void> {
  try {
    const conn = await amqp.connect(RABBITMQ_URL);
    const ch = await conn.createChannel();
    await ch.assertExchange(EXCHANGE, 'topic', { durable: true });
    const q = await ch.assertQueue('analytics.events', { durable: true });
    await ch.bindQueue(q.queue, EXCHANGE, '#');
    await ch.consume(
      q.queue,
      async (msg) => {
        if (!msg) return;
        try {
          const payload = JSON.parse(msg.content.toString()) as { userId?: string; eventType?: string; [k: string]: unknown };
          const db = getDb();
          await db.collection('analytics_events').insertOne({
            userId: payload.userId || 'system',
            eventType: payload.eventType || msg.fields.routingKey,
            payload,
            createdAt: new Date(),
          });
        } catch (e) {
          console.error('Analytics consumer error:', e);
        }
        ch.ack(msg);
      },
      { noAck: false }
    );
    console.log('Analytics event consumer started');
  } catch (e) {
    console.warn('Analytics consumer failed:', (e as Error).message);
  }
}
