import { apiClient } from "src/api/axiosClient";

import type { Starship } from "../types/starshipTypes";

export const fetchStarship = async (url: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(url);
    return response.data;
}

export const fetchStarshipById = async (id: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(`starships/${id}`);
    return response.data;
}