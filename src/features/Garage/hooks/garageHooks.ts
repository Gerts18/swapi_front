import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchGarageStarships, deleteGarageStarship } from "../api/garageApi";

export const GARAGE_STARSHIPS_QUERY_KEY = ["garageStarships"];

export const useGarageStarships = () => {
  return useQuery({
    queryKey: GARAGE_STARSHIPS_QUERY_KEY,
    queryFn: fetchGarageStarships,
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
