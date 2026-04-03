import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import {login, register} from "./usersThunks.ts";

export interface User {
    _id: string;
    username: string;
    token: string;
}

interface UsersState {
    user: User | null;
    registerLoading: boolean;
    loginLoading: boolean;
}

const initialState: UsersState = {
    user: null,
    registerLoading: false,
    loginLoading: false,
};

export const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        unsetUser: (state) => {
            state.user = null;
        }
    },

    extraReducers: (builder) => {

        builder.addCase(register.pending, (state) => {
            state.registerLoading = true;
        });
        builder.addCase(register.fulfilled, (state, action: PayloadAction<User>) => {
            state.registerLoading = false;
            state.user = action.payload;
        });
        builder.addCase(register.rejected, (state) => {
            state.registerLoading = false;
        });

        builder.addCase(login.pending, (state) => {
            state.loginLoading = true;
        });
        builder.addCase(login.fulfilled, (state, action: PayloadAction<User>) => {
            state.loginLoading = false;
            state.user = action.payload;
        });
        builder.addCase(login.rejected, (state) => {
            state.loginLoading = false;
        });
    }
});

export const { unsetUser } = usersSlice.actions;
export const usersReducer = usersSlice.reducer;