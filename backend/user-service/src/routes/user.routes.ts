import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.get('/search', authMiddleware, userController.searchUsers);
router.get('/profile', authMiddleware, userController.getProfile);
router.get('/:userId', authMiddleware, userController.getUserById);
router.put('/profile', authMiddleware, userController.updateProfile);
router.put('/avatar', authMiddleware, userController.uploadAvatar);
router.put('/cover', authMiddleware, userController.uploadCover);

export default router;
