import { createFileRoute } from "@tanstack/react-router";
import StarshipsPage from "src/features/Starships/page/StarshipPage";

export const Route = createFileRoute("/starships/$filmId")({
  component: StarshipRouteComponent,
});

function StarshipRouteComponent() {
  const { filmId } = Route.useParams();
  return <StarshipsPage filmId={filmId} />;
}
