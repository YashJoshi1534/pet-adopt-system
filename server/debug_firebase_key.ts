import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import admin from 'firebase-admin';

const envPath = path.join(__dirname, '.env');
dotenv.config({ path: envPath });

const log = (msg: string) => {
    console.log(msg);
    fs.appendFileSync('debug_output.txt', msg + '\n');
};

fs.writeFileSync('debug_output.txt', ''); // Clear file

log('--- Firebase Key Debug ---');
const privateKey = process.env.FIREBASE_PRIVATE_KEY;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const projectId = process.env.FIREBASE_PROJECT_ID;

if (!privateKey) {
    log('ERROR: FIREBASE_PRIVATE_KEY is missing from .env');
} else {
    log(`Private Key Loaded. Length: ${privateKey.length}`);
    const processedKey = privateKey.replace(/\\n/g, '\n');
    log(`Processed Key Length: ${processedKey.length}`);
    log(`First 50 chars (raw): ${JSON.stringify(privateKey.substring(0, 50))}`);
    log(`First 50 chars (processed): ${JSON.stringify(processedKey.substring(0, 50))}`);

    // Check for common issues
    if (processedKey.includes('"')) log('WARNING: Key contains double quotes!');
    if (!processedKey.startsWith('-----BEGIN PRIVATE KEY-----')) log('ERROR: Key does not start with header!');

    try {
        log('Attempting initialization...');
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId,
                    clientEmail,
                    privateKey: processedKey,
                }),
            });
        }
        log('SUCCESS: Firebase Admin Initialized!');
    } catch (error: any) {
        log(`FAILURE: Initialization Error: ${error.message}`);
        if (error.code) log(`Error Code: ${error.code}`);
    }
}
process.exit();
