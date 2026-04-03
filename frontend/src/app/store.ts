import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { usersReducer } from '../features/users/usersSlice';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import {postsReducer} from "../features/posts/postsSlice.ts";
import {commentsReducer} from "../features/comments/commentsSlice.ts";

const userPersistConfig = {
    key: 'store:user',
    storage: {
        getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
        setItem: (key: string, value: string) => {
            localStorage.setItem(key, value);
            return Promise.resolve();
        },
        removeItem: (key: string) => {
            localStorage.removeItem(key);
            return Promise.resolve();
        },
    },
    whitelist: ["user"],
};

const rootReducer = combineReducers({
    users: persistReducer(userPersistConfig, usersReducer),
    posts: postsReducer,
    comments: commentsReducer,
});

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;