import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';

export interface Comment {
    _id: string;
    text: string;
    user: { _id: string; username: string };
    post: string;
}

interface CommentMutation {
    post: string;
    text: string;
}

export const fetchComments = createAsyncThunk<Comment[], string>(
    'comments/fetchAll',
    async (postId) => {
        const response = await axiosApi.get<Comment[]>(`/comments?post=${postId}`);
        return response.data;
    }
);

export const createComment = createAsyncThunk<void, CommentMutation>(
    'comments/create',
    async (commentData) => {
        await axiosApi.post('/comments', commentData);
    }
);