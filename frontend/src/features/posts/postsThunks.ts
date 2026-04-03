import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';

export interface Post {
    _id: string;
    title: string;
    description: string;
    image: string | null;
    datetime: string;
    user: { _id: string; username: string };
    commentsCount: number;
}

export const fetchPosts = createAsyncThunk<Post[]>(
    'posts/fetchAll',
    async () => {
        const response = await axiosApi.get<Post[]>('/posts');
        return response.data;
    }
);

export const createPost = createAsyncThunk<void, FormData>(
    'posts/create',
    async (postData) => {
        await axiosApi.post('/posts', postData);
    }
);

export const fetchOnePost = createAsyncThunk<Post, string>(
    'posts/fetchOne',
    async (id) => {
        const response = await axiosApi.get<Post>(`/posts/${id}`);
        return response.data;
    }
);