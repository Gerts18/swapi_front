import { useGarageStarshipById } from "../hooks/garageHooks";
import { StarshipGarageEditForm } from "../components/StarshipGarageEditForm";
import { Skeleton } from "src/components/ui/skeleton";

interface GarageEditPageProps {
  starshipId: string;
}

const GarageEditPage = ({ starshipId }: GarageEditPageProps) => {
  const { data: starship, isLoading, isError } = useGarageStarshipById(starshipId);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
        <div className="w-full max-w-xl">
          <Skeleton className="h-[380px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (isError || !starship) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] w-full py-6">
        <div className="w-full max-w-xl p-6 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
          <p className="font-semibold">Error al cargar la nave del garaje</p>
          <p className="text-sm">No se pudo encontrar la información para la nave #{starshipId}.</p>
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
