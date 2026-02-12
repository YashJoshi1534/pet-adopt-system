import express from 'express';
import { registerUser, authUser, refreshToken, logoutUser, updateFcmToken } from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/refresh', refreshToken);
router.post('/refresh', refreshToken);
router.post('/logout', protect, logoutUser);
router.put('/fcm-token', protect, updateFcmToken);

export default router;
