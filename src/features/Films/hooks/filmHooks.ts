import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { fetchFilms } from "../api/filmsApi";

export const useFilms = () => {
  return useQuery({
    queryKey: ["films"],
    queryFn: () => fetchFilms(),
  });
};
