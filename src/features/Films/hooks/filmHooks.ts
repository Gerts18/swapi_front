import { useQuery } from "@tanstack/react-query";
import { fetchFilms } from "../api/filmsApi";

export const useFilms = () => {
  return useQuery({
    queryKey: ["films"],
    queryFn: () => fetchFilms(),
  });
};

export const useFilmById = (filmId: string) => {
  return useQuery({
    queryKey: ["films"],
    queryFn: fetchFilms,
    select: (films) => films.find((film) => String(film.episode_id) === filmId),
  });
};
