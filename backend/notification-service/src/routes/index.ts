import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import * as ctrl from '../controllers/notification.controller';

const router = Router();
router.use(authMiddleware);

router.get('/', ctrl.getNotifications);
router.get('/unread-count', ctrl.getUnreadCount);
router.put('/read-all', ctrl.markAllAsRead);
router.put('/:notificationId/read', ctrl.markAsRead);
router.delete('/:notificationId', ctrl.deleteNotification);

export default router;
