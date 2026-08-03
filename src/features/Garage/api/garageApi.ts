import { backendClient } from "src/api/axiosClient";
import type { GarageStarship } from "../types/garageTypes";
import type { GarageStarshipFormValues } from "../schemas/garageStarshipSchema";

const url = "starships";

export const fetchGarageStarships = async (): Promise<GarageStarship[]> => {
  const response = await backendClient.get<GarageStarship[]>(url);
  return response.data;
};

export const fetchGarageStarshipById = async (id: number | string): Promise<GarageStarship> => {
  const response = await backendClient.get<GarageStarship>(`${url}/${id}`);
  return response.data;
};

export const deleteGarageStarship = async (id: number): Promise<void> => {
  await backendClient.delete(`${url}/${id}`);
};

export const updateGarageStarship = async (
  id: number | string,
  starship: GarageStarshipFormValues
): Promise<GarageStarship> => {
  const response = await backendClient.put<GarageStarship>(`${url}/${id}`, starship);
  return response.data;
};


