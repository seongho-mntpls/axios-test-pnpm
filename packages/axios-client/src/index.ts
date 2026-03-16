import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

export const axiosInstance: AxiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

export const customInstance = <T>(config: AxiosRequestConfig) =>
  axiosInstance<T>(config);
