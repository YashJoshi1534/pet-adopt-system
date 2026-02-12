import * as admin from 'firebase-admin';
import dotenv from 'dotenv';
import path from 'path';

// 1. Ensure .env is loaded from the server root
// 'process.cwd()' refers to the directory where you run 'npm run dev' (the /server folder)
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// 2. Extract variables using the EXACT names from your .env file
const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;


// 3. Prevent double initialization (common in development/hot-reloading)
if (!admin.apps.length) {
    // Check if credentials exist before initializing
    if (projectId && clientEmail && privateKey) {
        // Handle private key formatting:
        // 1. Remove surrounding double quotes if present (dotenv parsing issue)
        // 2. Replace literal "\n" characters with actual newlines
        const processedKey = privateKey.replace(/^"|"$/g, '').replace(/\\n/g, '\n');

        console.log('DEBUG: Private Key loaded.');

        try {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId,
                    clientEmail,
                    privateKey: processedKey,
                }),
            });
            console.log('✅ Firebase Admin Initialized successfully');
        } catch (error) {
            console.error('❌ Firebase Admin Initialization Error:', error);
        }
    } else {
        console.warn('⚠️ Firebase Admin credentials not found in .env');
        console.log('Current status:', {
            projectId: !!projectId,
            clientEmail: !!clientEmail,
            privateKey: !!privateKey,
        });
    }
}

export default admin;