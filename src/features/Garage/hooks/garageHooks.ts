import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchGarageStarships,
  fetchGarageStarshipById,
  deleteGarageStarship,
  updateGarageStarship,
} from "../api/garageApi";
import type { GarageStarshipFormValues } from "../schemas/garageStarshipSchema";

export const GARAGE_STARSHIPS_QUERY_KEY = ["garageStarships"];

export const useGarageStarships = () => {
  return useQuery({
    queryKey: GARAGE_STARSHIPS_QUERY_KEY,
    queryFn: fetchGarageStarships,
  });
};

export const useGarageStarshipById = (id: number | string) => {
  return useQuery({
    queryKey: ["garageStarship", id],
    queryFn: () => fetchGarageStarshipById(id),
    enabled: !!id,
  });
};

export const useDeleteGarageStarship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteGarageStarship(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GARAGE_STARSHIPS_QUERY_KEY });
    },
  });
};

export const useUpdateGarageStarship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: GarageStarshipFormValues }) =>
      updateGarageStarship(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GARAGE_STARSHIPS_QUERY_KEY });
    },
  });
};


