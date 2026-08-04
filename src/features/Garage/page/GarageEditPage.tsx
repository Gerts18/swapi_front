import { useGarageStarshipById } from "../hooks/garageHooks";
import { StarshipGarageEditForm } from "../components/StarshipGarageEditForm";
import { Loader } from "src/components/Loader";
import { ErrorAlert } from "src/components/ErrorAlert";

interface GarageEditPageProps {
  starshipId: string;
}

const GarageEditPage = ({ starshipId }: GarageEditPageProps) => {
  const { data: starship, isLoading, isError } = useGarageStarshipById(starshipId);

  if (isLoading) {
    return <Loader message="Cargando nave..." />;
  }

  if (isError || !starship) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
        <div className="w-full max-w-xl">
          <ErrorAlert
            title="Error al cargar la nave del garaje"
            message={`No se pudo encontrar la información para la nave #${starshipId}.`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
      <div className="w-full max-w-xl">
        <StarshipGarageEditForm starship={starship} />
      </div>
    </div>
  );
};

export default GarageEditPage;
