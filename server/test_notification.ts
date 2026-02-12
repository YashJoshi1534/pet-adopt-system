import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from './src/models/User';
import { sendNotificationToToken } from './src/utils/notification';

// Load env
dotenv.config({ path: path.join(__dirname, '.env') });

const testNotification = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        const admin = await User.findOne({ role: 'admin', fcmToken: { $exists: true, $ne: null } });

        if (!admin) {
            console.log('No admin found, skipping test.');
            process.exit(0);
        }

        console.log(`Sending to: ${admin.email}`);
        await sendNotificationToToken(
            admin.fcmToken!,
            'Debug Test',
            'Testing fixed credentials.'
        );
        console.log('TEST SUCCESS: Notification sent without error.');
        process.exit();
    } catch (error) {
        console.error('TEST FAILED:', error);
        process.exit(1);
    }
};

testNotification();
