import mongoose, { Types } from 'mongoose';

const Schema = mongoose.Schema;

export interface PostFields {
    user: Types.ObjectId;
    title: string;
    description: string;
    image: string;
    datetime: Date;
}

const PostSchema = new Schema<PostFields>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        validate: {
            validator: function (this: any, value: string) {
                return Boolean(value || this.image);
            },
            message: 'You must provide either a description or an image',
        }
    },
    image: {
        type: String,
    },
    datetime: {
        type: Date,
        default: () => new Date(),
    }
});

const Post = mongoose.model<PostFields>('Post', PostSchema);
export default Post;