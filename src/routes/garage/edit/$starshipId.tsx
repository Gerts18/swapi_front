import { createFileRoute } from "@tanstack/react-router";
import GarageEditPage from "src/features/Garage/page/GarageEditPage";

export const Route = createFileRoute("/garage/edit/$starshipId")({
  component: GarageEditRouteComponent,
});

function GarageEditRouteComponent() {
  const { starshipId } = Route.useParams();
  return <GarageEditPage starshipId={starshipId} />;
}
