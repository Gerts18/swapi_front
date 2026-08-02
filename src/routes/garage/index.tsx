import { createFileRoute } from "@tanstack/react-router";
import GaragePage from "src/features/Garage/page/GaragePage";

export const Route = createFileRoute("/garage/")({
  component: GaragePage,
});
