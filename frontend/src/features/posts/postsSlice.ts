import { createSlice } from '@reduxjs/toolkit';
import {fetchPosts, createPost, type Post, fetchOnePost} from './postsThunks';

interface PostsState {
    items: Post[];
    onePost: Post | null;
    fetchLoading: boolean;
    fetchOneLoading: boolean;
    createLoading: boolean;
}

const initialState: PostsState = {
    items: [],
    onePost: null,
    fetchLoading: false,
    fetchOneLoading: false,
    createLoading: false,
};

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(fetchPosts.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchPosts.fulfilled, (state, action) => {
            state.fetchLoading = false;
            state.items = action.payload;
        });
        builder.addCase(fetchPosts.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(createPost.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createPost.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createPost.rejected, (state) => {
            state.createLoading = false;
        });

        builder.addCase(fetchOnePost.pending, (state) => {
            state.fetchOneLoading = true;
        });
        builder.addCase(fetchOnePost.fulfilled, (state, action) => {
            state.fetchOneLoading = false;
            state.onePost = action.payload;
        });
        builder.addCase(fetchOnePost.rejected, (state) => {
            state.fetchOneLoading = false;
        });
    }
});

export const postsReducer = postsSlice.reducer;