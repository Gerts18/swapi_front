import { apiClient, backendClient } from "src/api/axiosClient";

import type { Starship, StarshipFormValues } from "../types/starshipTypes";

const url = 'starships'

export const fetchStarship = async (url: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(url);
    return response.data;
}

export const fetchStarshipById = async (id: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(`${url}/${id}`);
    return response.data;
}

export const createStarship = async (starship: StarshipFormValues): Promise<Starship> => {
    const response = await backendClient.post<Starship>(url, starship);
    return response.data;
}