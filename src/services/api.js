import axios from "axios";
import { useAuthStore } from "../stores/useAuthStore";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    function (config) {
        const accessToken = useAuthStore.getState().token;
        config.headers.TokenCybersoft = import.meta.env.VITE_TOKEN_CYBERSOFT;
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    function (error) {
        return Promise.reject(error);
    },
);

api.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        return Promise.reject(error);
    },
);

export default api;
