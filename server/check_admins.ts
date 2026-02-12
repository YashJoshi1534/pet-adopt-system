import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from './src/models/User';

// Load env
dotenv.config({ path: path.join(__dirname, '.env') });

const checkAdmins = async () => {
    try {
        console.log('Connecting to DB...');
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log('Connected to DB');

        import fs from 'fs';

        // ... (inside checkAdmins)
        const admins = await User.find({ role: 'admin' });
        let output = `TOTAL ADMINS: ${admins.length}\n`;

        admins.forEach(admin => {
            output += `ADMIN: ${admin.email}, TOKEN: ${admin.fcmToken ? 'YES' : 'NO'}\n`;
        });

        fs.writeFileSync('admin_status.txt', output);
        console.log('Status written to admin_status.txt');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkAdmins();
