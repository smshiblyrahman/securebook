import { Server as SocketServer } from 'socket.io';
import jwt from 'jsonwebtoken';
import * as callService from '../services/call.service';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export function attachSignalingSocket(io: SocketServer): void {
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

    socket.on('call_user', async (data: { targetUserId: string; type?: 'audio' | 'video' }) => {
      const { targetUserId, type = 'video' } = data;
      try {
        const { id: callId } = await callService.createCall(userId, type as 'audio' | 'video');
        socket.emit('call_created', { callId });
        io.to(`user:${targetUserId}`).emit('incoming_call', {
          callId,
          fromUserId: userId,
          type,
          offer: (data as { offer?: unknown }).offer,
        });
      } catch (e) {
        socket.emit('call_error', { message: (e as Error).message });
      }
    });

    socket.on('answer_call', async (data: { callId: string; answer: unknown }) => {
      const { callId, answer } = data;
      await callService.addParticipant(callId, userId);
      await callService.updateCallStatus(callId, 'active');
      io.to(`user:${(data as { initiatorId?: string }).initiatorId}`).emit('call_answered', {
        callId,
        answer,
        userId,
      });
    });

    socket.on('ice_candidate', (data: { targetUserId: string; candidate: unknown }) => {
      io.to(`user:${data.targetUserId}`).emit('ice_candidate', {
        userId,
        candidate: data.candidate,
      });
    });

    socket.on('reject_call', async (data: { callId: string }) => {
      await callService.updateCallStatus(data.callId, 'missed');
      io.emit('call_rejected', { callId: data.callId, userId });
    });

    socket.on('end_call', async (data: { callId: string; targetUserIds?: string[] }) => {
      const { callId, targetUserIds } = data;
      await callService.leaveCall(callId, userId);
      await callService.updateCallStatus(callId, 'ended');
      if (targetUserIds?.length) {
        targetUserIds.forEach((uid) => io.to(`user:${uid}`).emit('call_ended', { callId, userId }));
      }
      io.to(`call:${callId}`).emit('call_ended', { callId, userId });
    });

    socket.on('join_call', (callId: string) => {
      socket.join(`call:${callId}`);
    });

    socket.on('toggle_audio', (data: { callId: string; enabled: boolean }) => {
      io.to(`call:${data.callId}`).emit('peer_audio_toggle', { userId, enabled: data.enabled });
    });

    socket.on('toggle_video', (data: { callId: string; enabled: boolean }) => {
      io.to(`call:${data.callId}`).emit('peer_video_toggle', { userId, enabled: data.enabled });
    });

    socket.on('disconnect', () => {});
  });
}
