import amqp from 'amqplib';
import { create } from '../services/notification.service';
import { getIo } from '../socket/notification.socket';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://admin:password@localhost:5672';
const EXCHANGE = 'securebook.events';

export async function startNotificationConsumer(): Promise<void> {
  try {
    const conn = await amqp.connect(RABBITMQ_URL);
    const ch = await conn.createChannel();
    await ch.assertExchange(EXCHANGE, 'topic', { durable: true });
    const q = await ch.assertQueue('notification.queue', { durable: true });
    await ch.bindQueue(q.queue, EXCHANGE, 'message.sent');
    await ch.bindQueue(q.queue, EXCHANGE, 'post.created');
    await ch.bindQueue(q.queue, EXCHANGE, 'post.liked');
    await ch.bindQueue(q.queue, EXCHANGE, 'friend.request_sent');
    await ch.bindQueue(q.queue, EXCHANGE, 'friend.request_accepted');
    await ch.consume(
      q.queue,
      async (msg) => {
        if (!msg) return;
        try {
          const payload = JSON.parse(msg.content.toString()) as {
            userId?: string;
            recipientIds?: string[];
            conversationId?: string;
            senderId?: string;
            type?: string;
            actorId?: string;
            entityType?: string;
            entityId?: string;
            content?: string;
          };
          const userIds = payload.recipientIds || (payload.userId ? [payload.userId] : []);
          const type = payload.type || 'message.sent';
          const content = payload.content || 'New notification';
          for (const uid of userIds) {
            await create(uid, type, content, {
              actorId: payload.senderId || payload.actorId,
              entityType: payload.entityType || 'conversation',
              entityId: payload.conversationId || payload.entityId,
            });
            const io = getIo();
            if (io) io.to(`user:${uid}`).emit('notification', { type, content });
          }
        } catch (e) {
          console.error('Consumer error:', e);
        }
        ch.ack(msg);
      },
      { noAck: false }
    );
    console.log('Notification consumer started');
  } catch (e) {
    console.warn('Notification consumer failed:', (e as Error).message);
  }
}
