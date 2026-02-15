import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import * as messageController from '../controllers/message.controller';
import * as conversationController from '../controllers/conversation.controller';

const router = Router();

router.use(authMiddleware);

router.post('/conversations', conversationController.createConversation);
router.get('/conversations', conversationController.getConversations);
router.get('/conversations/:conversationId', conversationController.getConversation);
router.delete('/conversations/:conversationId', conversationController.deleteConversation);
router.post('/conversations/:conversationId/participants', conversationController.addParticipant);
router.delete('/conversations/:conversationId/participants/:participantId', conversationController.removeParticipant);

router.post('/conversations/:conversationId/messages', messageController.sendMessage);
router.get('/conversations/:conversationId/messages', messageController.getMessages);
router.put('/conversations/:conversationId/read', messageController.markAsRead);
router.delete('/messages/:messageId', messageController.deleteMessage);
router.put('/messages/:messageId', messageController.editMessage);

export default router;
