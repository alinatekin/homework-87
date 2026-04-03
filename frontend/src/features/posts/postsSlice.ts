import { createSlice } from '@reduxjs/toolkit';
import {fetchPosts, createPost, type Post} from './postsThunks';

interface PostsState {
    items: Post[];
    fetchLoading: boolean;
    createLoading: boolean;
}

const initialState: PostsState = {
    items: [],
    fetchLoading: false,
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
    }
});

export const postsReducer = postsSlice.reducer;