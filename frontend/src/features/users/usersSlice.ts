import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

export interface User {
    _id: string;
    username: string;
    token: string;
}

interface UsersState {
    user: User | null;
}

const initialState: UsersState = {
    user: null,
};

export const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
        },
        unsetUser: (state) => {
            state.user = null;
        }
    }
});

export const { setUser, unsetUser } = usersSlice.actions;
export const usersReducer = usersSlice.reducer;