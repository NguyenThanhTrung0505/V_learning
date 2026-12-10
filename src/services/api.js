import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const api = axios.create({
    baseURL: process.env.API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    function (config) {
        const accessToken = localStorage.getItem("accessToken");

        config.headers.TokenCybersoft = process.env.TOKEN_CYBERSOFT;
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
