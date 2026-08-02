import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold tracking-tight">¡Bienvenido!</h1>
      <p className="text-muted-foreground">Explora la información del universo Star Wars a través del menú lateral.</p>
    </div>
  );
}

