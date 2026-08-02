import { useFilms } from "src/features/Films/hooks/filmHooks";
import type { Film } from "src/features/Films/types/filmTypes";
import { FilmsTable } from "../components/FilmsTable";
import { Skeleton } from "src/components/ui/skeleton";
import { Film as FilmIcon } from "lucide-react";

const FilmsPage = () => {
  const { data, isLoading, isError } = useFilms();
  const films: Film[] = data ? data : [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-8 w-48" />
        </div>
        <div className="rounded-xl border p-4 space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
        <p className="font-semibold">Error loading films</p>
        <p className="text-sm">Unable to retrieve Star Wars films from SWAPI API.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FilmIcon className="size-5" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Star Wars Films</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Browse films from the Star Wars saga and inspect their featured starships.
        </p>
      </div>

      <FilmsTable films={films} />
    </div>
  );
};

export default FilmsPage;

