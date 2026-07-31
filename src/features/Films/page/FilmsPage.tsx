import { Link } from "@tanstack/react-router";
import { useFilms } from "src/features/Films/hooks/filmHooks";

import type { Film } from "src/features/Films/types/filmTypes";

const FilmsPage = () => {
  const { data, isLoading, isError } = useFilms();
  const films: Film[] = data ? data : [];
  
  films.forEach((film, index) => {
    film.id = index + 1
  })

  if (isLoading) {
    return <div>Loading films...</div>;
  }

  if (isError) {
    return <div>Error loading films.</div>;
  }

  return (
    <div>
      <ul>
        {films.map((film: Film) => (
          <Link
            key={film.id}
            to="/films/$filmId"
            params={{ filmId: String(film.id) }}
          >
            <li key={film.id}>{film.title}</li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default FilmsPage;
