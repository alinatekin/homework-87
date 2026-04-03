import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../../axiosApi';
import {unsetUser, type User} from './usersSlice';

export interface RegisterMutation {
    username: string;
    password?: string;
}

export const register = createAsyncThunk<User, RegisterMutation>(
    'users/register',
    async (registerMutation) => {
        const response = await axiosApi.post<User>('/users', registerMutation);
        return response.data;
    }
);

export const login = createAsyncThunk<User, RegisterMutation>(
    'users/login',
    async (loginMutation) => {
        const response = await axiosApi.post<{ message: string; user: User }>('/users/sessions', loginMutation);
        return response.data.user;
    }
);

export const logout = createAsyncThunk<void, void>(
    'users/logout',
    async (_, { dispatch }) => {
        await axiosApi.delete('/users/sessions');
        dispatch(unsetUser());
    }
);