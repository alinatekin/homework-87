import mongoose, { Types } from 'mongoose';

const Schema = mongoose.Schema;

export interface CommentFields {
    user: Types.ObjectId;
    post: Types.ObjectId;
    text: string;
}

const CommentSchema = new Schema<CommentFields>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    post: {
        type: Schema.Types.ObjectId,
        ref: 'Post',
        required: true,
    },
    text: {
        type: String,
        required: true,
    }
});

const Comment = mongoose.model<CommentFields>('Comment', CommentSchema);
export default Comment;