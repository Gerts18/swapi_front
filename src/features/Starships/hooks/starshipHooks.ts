import { useQueries, useQuery } from "@tanstack/react-query";

import { fetchStarship, fetchStarshipById } from "../api/starshipApi";

import type { StarshipsUrls } from "../types/starshipTypes";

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

