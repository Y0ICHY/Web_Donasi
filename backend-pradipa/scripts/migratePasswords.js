import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../login/User/user.model.js';

dotenv.config();

async function migratePasswords() {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log('Connected to MongoDB');

        const users = await User.find({});
        console.log(`Found ${users.length} users`);

        for (const user of users) {
            // Normalize role to lowercase
            if (user.role && user.role !== user.role.toLowerCase()) {
                console.log(`Normalizing role for user: ${user.username} from '${user.role}' to '${user.role.toLowerCase()}'`);
                user.role = user.role.toLowerCase();
            }
            
            // Check if password is already hashed (bcrypt hashes start with $2a$, $2b$, $2x$, $2y$)
            if (!user.password.startsWith('$2')) {
                console.log(`Hashing password for user: ${user.username}`);
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
                await user.save();
            } else {
                console.log(`Password already hashed for user: ${user.username}`);
            }
        }

        console.log('Password migration complete');
        process.exit(0);
    } catch (error) {
        console.error('Error during migration:', error);
        process.exit(1);
    }
}

migratePasswords();
