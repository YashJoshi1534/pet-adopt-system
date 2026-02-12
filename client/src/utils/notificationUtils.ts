import { getToken } from 'firebase/messaging';
import { messaging } from '../firebase';
// import api from '../api/axios';
import { toast } from 'react-toastify';

const VAPID_KEY = import.meta.env.VITE_REACT_BASE_NOTIFICATION_VAPID_KEY;

export const requestFCMToken = async () => {
    try {
        console.log('Requesting FCM token...');
        if (!('Notification' in window)) {
            console.warn('This browser does not support desktop notification');
            toast.error('This browser does not support desktop notification');
            return null;
        }

        if (!messaging) {
            console.warn('Firebase messaging is not initialized');
            console.error('Check your .env file for Firebase config.');
            return null;
        }

        if (Notification.permission === 'denied') {
            console.log('Notification permission was previously denied.');
            // toast.info('Notifications are blocked. Please enable them in your browser settings.');
            return null;
        }

        console.log('Requesting permission...');
        const permission = await Notification.requestPermission();
        console.log('Permission status:', permission);

        if (permission === 'granted') {
            console.log('Permission granted, getting token...');
            const token = await getToken(messaging, {
                vapidKey: VAPID_KEY,
            });
            console.log('FCM Token retrieved:', token);

            if (token) {
                // Send token to backend
                // await api.put('/auth/fcm-token', { fcmToken: token }); // Moved to Login/AuthContext
                // console.log('FCM token stored successfully');
                return token;
            } else {
                console.warn('No registration token available. Request permission to generate one.');
            }
        } else {
            console.log('Notification permission denied');
            toast.info('Please enable notifications to receive updates about your adoption request.');
        }
    } catch (error) {
        console.error('Error requesting FCM token:', error);
        toast.error('Error requesting notification token. Check console for details.');
    }
    return null;
};
