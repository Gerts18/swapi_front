import { useStarshipById } from "../hooks/starshipHooks";
import StarshipEditForm from "../components/StarshipEditForm";
import { Loader } from "src/components/Loader";
import { ErrorAlert } from "src/components/ErrorAlert";

interface StarshipEditPageProps {
  starshipId: string;
}

const StarshipEditPage = ({ starshipId }: StarshipEditPageProps) => {
  const { data: starship, isLoading, isError } = useStarshipById(starshipId);

  if (isLoading) {
    return <Loader message="Cargando nave..." />;
  }

  if (isError || !starship) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
        <div className="w-full max-w-xl">
          <ErrorAlert
            title="Error al cargar la nave"
            message={`No se pudo encontrar la información para la nave #${starshipId}.`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
      <div className="w-full max-w-xl">
        <StarshipEditForm starship={starship} />
      </div>
    </div>
  );
};

export default StarshipEditPage;


