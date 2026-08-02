import { useQueries } from "@tanstack/react-query";

import { fetchStarship } from "../api/starshipApi";

import type { StarshipsUrls } from "../types/starshipTypes";

export const useStarships = (urls: StarshipsUrls) => {
  return useQueries({
    queries: urls.map((url) => ({
      queryKey: ["starship", url],
      queryFn: () => fetchStarship(url),
    })),
  });
};
