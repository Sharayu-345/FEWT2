const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Event = require('./models/Event');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Event.deleteMany();

        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            role: 'admin'
        });

        // Insert sample events
        await Event.create([
            {
                title: 'Tech Conference 2026',
                description: 'Annual technology conference covering the latest in AI and Web Dev.',
                date: new Date('2026-06-15T09:00:00Z'),
                category: 'Professional Events',
                imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
                user: adminUser._id
            },
            {
                title: 'John\'s 30th Birthday',
                description: 'A grand celebration for John turning 30!',
                date: new Date('2026-07-20T18:00:00Z'),
                category: 'Birthday',
                imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
                user: adminUser._id
            },
            {
                title: 'Music Festival 2026',
                description: 'A weekend full of live bands and DJ sets!',
                date: new Date('2026-08-10T12:00:00Z'),
                category: 'Celebration',
                imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=800&auto=format&fit=crop',
                user: adminUser._id
            },
            {
                title: 'Startup Pitch Night',
                description: 'Watch new startups pitch their ideas to investors.',
                date: new Date('2026-09-05T18:00:00Z'),
                category: 'Professional Events',
                imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop',
                user: adminUser._id
            },
            {
                title: 'Yoga Retreat',
                description: 'Relax and unwind with our weekend yoga retreat in the mountains.',
                date: new Date('2026-10-12T08:00:00Z'),
                category: 'Anniversary',
                imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
                user: adminUser._id
            }
        ]);
        
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
