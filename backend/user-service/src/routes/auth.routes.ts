import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/refresh', authController.refreshToken);

export default router;
