import mongoose from 'mongoose';
import crypto from 'crypto';
import User from './models/User';
import Post from './models/Post';
import Comment from './models/Comment';

const run = async () => {
    await mongoose.connect('mongodb://localhost/forum_db');
    const db = mongoose.connection;

    try {
        await db.dropDatabase();
        console.log('Database dropped successfully');
    } catch (e) {
        console.log('No database to drop');
    }

    const user1 = await User.create({
        username: 'JohnDoe',
        password: '123',
        token: crypto.randomUUID(),
    });

    const user2 = await User.create({
        username: 'JaneSmith',
        password: '123',
        token: crypto.randomUUID(),
    });
    console.log('Users created');

    const post1 = await Post.create({
        user: user1._id,
        title: 'Spring is finally here! 🌸',
        description: 'I can\'t believe how warm it is outside today. Time to finally put away those heavy winter coats!',
    });

    const post2 = await Post.create({
        user: user2._id,
        title: 'Weekend plans?',
        description: 'The forecast says it will be sunny all weekend. Anyone going to the park or doing a BBQ?',
    });
    console.log('Posts created');

    await Comment.create([
        {
            user: user2._id,
            post: post1._id,
            text: 'I know, right? I already had my first iced coffee of the year today! 🥤',
        },
        {
            user: user1._id,
            post: post1._id,
            text: 'Oh, iced coffee sounds amazing right now. I need to get one.',
        },
        {
            user: user1._id,
            post: post2._id,
            text: 'I am definitely going for a hike on Saturday if the weather holds up! ⛰️',
        },
        {
            user: user2._id,
            post: post2._id,
            text: 'A hike sounds lovely! Take some photos for us.',
        }
    ]);
    console.log('Comments created');

    await db.close();
};

run().catch(console.error);