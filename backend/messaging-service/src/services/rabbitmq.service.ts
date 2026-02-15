import amqp from 'amqplib';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://admin:password@localhost:5672';
const EXCHANGE = 'securebook.events';
let channel: amqp.Channel | null = null;

export async function connectRabbitMQ(): Promise<amqp.Channel> {
  if (channel) return channel;
  const conn = await amqp.connect(RABBITMQ_URL);
  channel = await conn.createChannel();
  await channel.assertExchange(EXCHANGE, 'topic', { durable: true });
  return channel;
}

export async function publishMessageNotification(
  payload: { conversationId: string; senderId: string; recipientIds: string[]; messageId: string }
): Promise<void> {
  try {
    const ch = await connectRabbitMQ();
    ch.publish(EXCHANGE, 'message.sent', Buffer.from(JSON.stringify(payload)), { persistent: true });
  } catch (e) {
    console.error('RabbitMQ publish error:', e);
  }
}
