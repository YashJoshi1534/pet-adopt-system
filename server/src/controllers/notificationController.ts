import { Request, Response } from 'express';
import User from '../models/User';
import { sendNotificationToToken } from '../utils/notification';
import { ApiResponse } from '../utils/apiResponse';

export const notifyUser = async (req: Request, res: Response) => {
    const { userId, title, body } = req.body;

    if (!userId || !title || !body) {
        return ApiResponse.error(res, 'Missing required fields: userId, title, body', 400);
    }

    try {
        const user = await User.findById(userId);

        if (!user) {
            return ApiResponse.error(res, 'User not found', 404);
        }

        if (!user.fcmToken) {
            return ApiResponse.error(res, 'User has no FCM token registered', 400);
        }

        const response = await sendNotificationToToken(user.fcmToken, title, body);

        return ApiResponse.success(res, 'Notification sent successfully', response);
    } catch (error) {
        console.error('Notification error:', error);
        return ApiResponse.error(res, 'Failed to send notification', 500);
    }
};
