import { createFileRoute } from "@tanstack/react-router";


export const Route = createFileRoute("/films/$filmId")({
  loader: async ({ params }) => {
    return {
      film: params.filmId,
    };
  },
  component: IndividualFilm,
});

function IndividualFilm() {
  const { film } = Route.useLoaderData();

  return <div>Hello {film} </div>;
}
