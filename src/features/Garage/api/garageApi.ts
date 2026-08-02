import { backendClient } from "src/api/axiosClient";
import type { GarageStarship } from "../types/garageTypes";

const url = "starships";

export const fetchGarageStarships = async (): Promise<GarageStarship[]> => {
  const response = await backendClient.get<GarageStarship[]>(url);
  return response.data;
};

export const deleteGarageStarship = async (id: number): Promise<void> => {
  await backendClient.delete(`${url}/${id}`);
};
