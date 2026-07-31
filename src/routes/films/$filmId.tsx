import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/films/$filmId")({
  component: IndividualFilm,
  loader: async ({ params }) => {
    return {
      film: params.filmId,
    };
  },
});

function IndividualFilm() {
  const {film} = Route.useLoaderData();

  return <div>Hello {film} </div>;
}
