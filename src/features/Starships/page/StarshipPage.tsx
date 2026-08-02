import { Link } from "@tanstack/react-router";
import { useStarships } from "../hooks/starshipHooks";
import { useFilmById } from "src/features/Films/hooks/filmHooks";

interface StarshipPageProps {
  filmId: string;
}

const StarshipsPage = ({ filmId }: StarshipPageProps) => {
  const { data: film, isLoading: isFilmLoading } = useFilmById(filmId);

  const starships = useStarships(film?.starships ?? []);

  const isStarshipsLoading = starships.some((q) => q.isLoading);

  if (isFilmLoading) return <div>Loading film...</div>;
  if (!film) return <div>Film not found</div>;

  return (
    <div>
      <h1>{film.title}</h1>
      <h2>Starships</h2>
      {isStarshipsLoading ? (
        <div>Loading starships...</div>
      ) : (
        <ul>
          {starships.map((starship, index) => {
            if (starship.isLoading) return <li key={index}>Loading...</li>;
            if (starship.isError || !starship.data)
              return <li key={index}>Error loading starship</li>;
            
            const starshipId = starship.data.url.split("/").filter(Boolean).pop() ?? "";

            return (
              <li key={starship.data.url}>
                <Link
                  to="/starships/edit/$starshipId"
                  params={{ starshipId }}
                >
                  {starship.data.name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default StarshipsPage;
