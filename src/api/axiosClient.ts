import axios from "axios";

const baseUrl = import.meta.env.VITE_SWAPI_URL 

export const apiClient = axios.create({
  baseURL: `${baseUrl}/api/`,
  headers: {
    "Content-Type": "application/json",
  },
});
