import express from 'express';
import { notifyUser } from '../controllers/notificationController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/send', protect, admin, notifyUser);

export default router;
