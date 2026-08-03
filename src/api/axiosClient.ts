import axios from "axios";

const baseUrl = import.meta.env.VITE_SWAPI_URL 

export const apiClient = axios.create({
  baseURL: `${baseUrl}/api/`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const backendClient = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}/`,
  headers: {
    "Content-Type": "application/json",
  },
});
