import { createFileRoute } from "@tanstack/react-router";
import introVideo from "../assets/intro.mp4";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="space-y-6 flex flex-col items-center justify-center">
      <div className="space-y-2 flex flex-col items-center" >
        <h1 className="text-2xl font-bold tracking-tight">¡Bienvenido!</h1>
        <p className="text-muted-foreground">
          Explora la información del universo Star Wars a través del menú lateral.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg max-w-4xl">
        <video
          src={introVideo}
          autoPlay
          muted
          loop
          className="w-full h-auto rounded-xl aspect-video object-cover"
        >
          Tu navegador no soporta el elemento de video.
        </video>
      </div>
    </div>
  );
}


