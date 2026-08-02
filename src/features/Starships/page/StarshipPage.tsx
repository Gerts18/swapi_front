import { Link } from "@tanstack/react-router";
import { useStarships } from "../hooks/starshipHooks";
import { useFilmById } from "src/features/Films/hooks/filmHooks";
import { StarshipsTable } from "../components/StarshipsTable";
import { Skeleton } from "src/components/ui/skeleton";
import { Button } from "src/components/ui/button";
import { ArrowLeft, Rocket } from "lucide-react";

interface StarshipPageProps {
  filmId: string;
}

const StarshipsPage = ({ filmId }: StarshipPageProps) => {
  const { data: film, isLoading: isFilmLoading } = useFilmById(filmId);
  const starships = useStarships(film?.starships ?? []);

  if (isFilmLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!film) {
    return (
      <div className="p-6 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
        <p className="font-semibold">Film not found</p>
        <p className="text-sm">Unable to locate details for film ID #{filmId}.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <Button
            size="sm"
            variant="ghost"
            render={<Link to="/films" />}
            className="mb-2"
          >
            <ArrowLeft className="size-4 mr-1" />
            Back to Films
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Rocket className="size-5" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{film.title} - Starships</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Starships featured in Episode {film.episode_id}. Click &quot;Add to garage&quot; to edit a starship&apos;s details.
          </p>
        </div>
      </div>

      <StarshipsTable starships={starships} />
    </div>
  );
};

export default StarshipsPage;

