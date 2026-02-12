import admin from '../config/firebase';

export const sendNotificationToToken = async (
    fcmToken: string,
    title: string,
    body: string
) => {
    if (!admin.apps.length) {
        console.warn('Firebase Admin not initialized. Skipping notification.');
        return;
    }

    const message = {
        token: fcmToken,
        notification: {
            title,
            body,
        },
    };

    try {
        const response = await admin.messaging().send(message);
        console.log('Notification sent successfully:', response);
        return response;
    } catch (error) {
        console.error('Error sending notification:', error);
        throw error;
    }
};

export const sendMulticastNotification = async (tokens: string[], title: string, body: string) => {
    if (!admin.apps.length) {
        console.warn('Firebase Admin not initialized. Skipping notification.');
        return;
    }

    try {
        const response = await admin.messaging().sendEachForMulticast({
            tokens,
            notification: {
                title,
                body,
            },
        });

        console.log(`${response.successCount} messages were sent successfully`);

        if (response.failureCount > 0) {
            console.error(`${response.failureCount} messages failed to send.`);
            response.responses.forEach((resp, idx) => {
                if (!resp.success) {
                    console.error(`Token at index ${idx} failed:`, resp.error);
                }
            });
        }
    } catch (error) {
        console.error('Error sending multicast notification:', error);
    }
};
