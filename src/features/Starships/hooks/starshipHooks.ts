import { useQueries, useQuery } from "@tanstack/react-query";

import { fetchStarship, fetchStarshipById, createStarship } from "../api/starshipApi";

import type { StarshipsUrls, StarshipFormValues } from "../types/starshipTypes";

export const useStarships = (urls: StarshipsUrls) => {
  return useQueries({
    queries: urls.map((url) => ({
      queryKey: ["starship", url],
      queryFn: () => fetchStarship(url),
    })),
  });
};

export const useStarshipById = (id: string) => {
  return useQuery({
    queryKey: ["starshipById", id],
    queryFn: () => fetchStarshipById(id),
    enabled: !!id,
  });
};

export const useCreateStarship = (starship: StarshipFormValues) => {
  return useQuery({
    queryKey: ["createStarship"],
    queryFn: () => createStarship(starship),
  });
}

