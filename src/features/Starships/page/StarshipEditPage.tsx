import { useStarshipById } from "../hooks/starshipHooks";
import StarshipEditForm from "../components/StarshipEditForm";
import { Skeleton } from "src/components/ui/skeleton";

interface StarshipEditPageProps {
  starshipId: string;
}

const StarshipEditPage = ({ starshipId }: StarshipEditPageProps) => {
  const { data: starship, isLoading, isError } = useStarshipById(starshipId);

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
          <p className="font-semibold">Error loading starship</p>
          <p className="text-sm">Unable to locate details for starship #{starshipId}.</p>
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


