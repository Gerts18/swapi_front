import { createFileRoute } from "@tanstack/react-router";
import StarshipEditPage from "src/features/Starships/page/StarshipEditPage";

export const Route = createFileRoute("/starships/edit/$starshipId")({
  component: StarshipEditRouteComponent,
});

function StarshipEditRouteComponent() {
  const { starshipId } = Route.useParams();
  return <StarshipEditPage starshipId={starshipId} />;
}
