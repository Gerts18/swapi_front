import { useStarshipById } from "../hooks/starshipHooks";
import StarshipEditForm from "../components/StarshipEditForm";

interface StarshipEditPageProps {
  starshipId: string;
}

const StarshipEditPage = ({ starshipId }: StarshipEditPageProps) => {
  const { data: starship, isLoading, isError } = useStarshipById(starshipId);

  if (isLoading) return <div>Loading starship details...</div>;
  if (isError || !starship) return <div>Error loading starship #{starshipId}</div>;

  return (
    <div>
      <h1>Edit Starship: {starship.name}</h1>
      <StarshipEditForm starship={starship} />
    </div>
  );
};

export default StarshipEditPage;
