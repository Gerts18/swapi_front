import { apiClient, backendClient } from "src/api/axiosClient";

import type { Starship, StarshipFormValues } from "../types/starshipTypes";

export const fetchStarship = async (url: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(url);
    return response.data;
}

export const fetchStarshipById = async (id: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(`starships/${id}`);
    return response.data;
}

export const createStarship = async (starship: StarshipFormValues): Promise<Starship> => {
    const response = await backendClient.post<Starship>('starship', starship);
    return response.data;
}