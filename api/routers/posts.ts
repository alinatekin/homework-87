import express from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post';
import Comment from '../models/Comment';
import auth, { RequestWithUser } from '../middleware/auth';
import { imagesUpload } from '../multer';

const postsRouter = express.Router();

postsRouter.get('/', async (req, res, next) => {
    try {
        const posts = await Post.find()
            .sort({ datetime: -1 })
            .populate('user', 'username')
            .lean();

        const postsWithCommentCounts = await Promise.all(posts.map(async (post) => {
            const commentsCount = await Comment.countDocuments({ post: post._id });
            return {
                ...post,
                commentsCount
            };
        }));

        return res.send(postsWithCommentCounts);
    } catch (error) {
        return next(error);
    }
});

postsRouter.get('/:id', async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id).populate('user', 'username');
        if (!post) {
            return res.status(404).send({ error: 'Post not found' });
        }
        return res.send(post);
    } catch (error) {
        return next(error);
    }
});

postsRouter.post('/', auth, imagesUpload.single('image'), async (req: RequestWithUser, res, next) => {
    try {
        const postData = {
            user: req.user?._id,
            title: req.body.title,
            description: req.body.description || '',
            image: req.file ? 'images/' + req.file.filename : null,
        };

        const post = new Post(postData);
        await post.save();

        return res.send(post);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(error);
        }
        return next(error);
    }
});

export default postsRouter;