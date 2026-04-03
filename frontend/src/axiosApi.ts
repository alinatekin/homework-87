import axios from 'axios';
import type {Store} from "@reduxjs/toolkit";
import type {RootState} from "./app/store.ts";

const axiosApi = axios.create({
    baseURL: 'http://localhost:8000'
});

export const addInterceptors = (store: Store<RootState>) => {
    axiosApi.interceptors.request.use((config) => {
        const token = store.getState().users.user?.token;

        if (token) {
            config.headers.set('Authorization', token);
        }

        return config;
    });
};

export default axiosApi;