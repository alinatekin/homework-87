import express from 'express';
import mongoose from 'mongoose';
import Comment from '../models/Comment';
import auth, { RequestWithUser } from '../middleware/auth';

const commentsRouter = express.Router();

commentsRouter.get('/', async (req, res, next) => {
    try {
        const postId = req.query.post as string;

        if (!postId) {
            return res.status(400).send({ error: 'Post ID is required' });
        }

        const comments = await Comment.find({ post: postId })
            .populate('user', 'username');

        return res.send(comments);
    } catch (error) {
        return next(error);
    }
});

commentsRouter.post('/', auth, async (req: RequestWithUser, res, next) => {
    try {
        const commentData = {
            user: req.user?._id,
            post: req.body.post,
            text: req.body.text
        };

        const comment = new Comment(commentData);
        await comment.save();

        return res.send(comment);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(error);
        }
        return next(error);
    }
});

export default commentsRouter;