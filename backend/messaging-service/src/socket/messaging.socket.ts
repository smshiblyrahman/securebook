import { Server as SocketServer } from 'socket.io';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export function attachMessagingSocket(io: SocketServer): void {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Auth required'));
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
      (socket as unknown as { userId: string }).userId = decoded.userId;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const userId = (socket as unknown as { userId: string }).userId;
    socket.join(`user:${userId}`);

    socket.on('join_conversation', (conversationId: string) => {
      socket.join(`conversation:${conversationId}`);
    });

    socket.on('leave_conversation', (conversationId: string) => {
      socket.leave(`conversation:${conversationId}`);
    });

    socket.on('typing_start', (data: { conversationId: string }) => {
      socket.to(`conversation:${data.conversationId}`).emit('typing_start', { userId });
    });

    socket.on('typing_stop', (data: { conversationId: string }) => {
      socket.to(`conversation:${data.conversationId}`).emit('typing_stop', { userId });
    });

    socket.on('mark_as_read', (data: { conversationId: string; messageIds?: string[] }) => {
      io.to(`conversation:${data.conversationId}`).emit('messages_read', {
        userId,
        messageIds: data.messageIds,
      });
    });

    socket.on('disconnect', () => {});
  });
}

export function emitNewMessage(io: SocketServer, conversationId: string, message: unknown): void {
  io.to(`conversation:${conversationId}`).emit('new_message', message);
}
