import { apiClient } from "src/api/axiosClient";

import type { Starship } from "../types/starshipTypes";

export const fetchStarship = async (url: string): Promise<Starship> => {
    const response = await apiClient.get<Starship>(url);
    return response.data;
}