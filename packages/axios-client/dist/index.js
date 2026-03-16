import axios from "axios";
export const axiosInstance = axios.create({
    headers: {
        "Content-Type": "application/json",
    },
});
export const customInstance = (config) => axiosInstance(config);
