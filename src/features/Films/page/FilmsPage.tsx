import { useFilms } from "src/features/Films/hooks/filmHooks";
import type { Film } from "src/features/Films/types/filmTypes";
import { FilmsTable } from "../components/FilmsTable";
import { Film as FilmIcon } from "lucide-react";
import { Loader } from "src/components/Loader";
import { ErrorAlert } from "src/components/ErrorAlert";

const FilmsPage = () => {
  const { data, isLoading, isError } = useFilms();
  const films: Film[] = data ? data : [];

  if (isLoading) {
    return <Loader message="Cargando películas..." />;
  }

  if (isError) {
    return (
      <ErrorAlert
        title="Error al cargar las películas"
        message="No se pudieron obtener las películas de Star Wars desde la API SWAPI."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FilmIcon className="size-5" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Películas de Star Wars</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Explora las películas de la saga Star Wars y consulta sus naves espaciales asociadas.
        </p>
      </div>

      <FilmsTable films={films} />
    </div>
  );
};

export default FilmsPage;


