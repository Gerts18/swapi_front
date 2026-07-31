import { createFileRoute } from "@tanstack/react-router";
import FilmsPage from "src/features/Films/page/FilmsPage"

export const Route = createFileRoute("/films/")({
  component: FilmsPage,
});


