import axios from "axios";
import { getEnv } from "../helpers";
import { AxiosInstance } from "axios";

const { VITE_API_URL } = getEnv();

const Api: AxiosInstance = axios.create({
  baseURL: VITE_API_URL,
});

/// interceptores

Api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  // if (token) {
  //   const isTokenExpired = isExpired(token);
  //   if (isTokenExpired) {
  //     console.log('El token está expirado, realizar acciones específicas');
  //   }
  // }
  config.headers.Authorization = `Bearer ${token}`

  return config;
});

export default Api;
