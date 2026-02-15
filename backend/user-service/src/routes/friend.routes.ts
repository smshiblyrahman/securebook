import { Router } from 'express';
import * as friendController from '../controllers/friend.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.post('/requests', friendController.sendFriendRequest);
router.get('/friends', friendController.getFriends);
router.get('/requests', friendController.getFriendRequests);
router.put('/requests/:friendId/accept', friendController.acceptFriendRequest);
router.put('/requests/:friendId/reject', friendController.rejectFriendRequest);
router.delete('/friends/:friendId', friendController.removeFriend);
router.post('/block', friendController.blockUser);
router.delete('/block/:blockedId', friendController.unblockUser);

export default router;
