import { useState } from "react";
import { Warehouse } from "lucide-react";
import { useGarageStarships, useDeleteGarageStarship } from "../hooks/garageHooks";
import { GarageTable } from "../components/GarageTable";
import { Skeleton } from "src/components/ui/skeleton";

const GaragePage = () => {
  const { data: starships = [], isLoading, isError } = useGarageStarships();
  const deleteMutation = useDeleteGarageStarship();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    setDeletingId(id);
    deleteMutation.mutate(id, {
      onSettled: () => {
        setDeletingId(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-8 w-48" />
          </div>
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="rounded-xl border p-4 space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive space-y-1">
        <p className="font-semibold">Error al cargar las naves del garaje</p>
        <p className="text-sm">
          No se pudieron obtener las naves desde el servidor backend. Asegúrate de que el servidor backend esté en ejecución.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Warehouse className="size-5" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Garaje de Naves</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Naves espaciales guardadas en el servidor ({starships.length} naves en total).
        </p>
      </div>

      <GarageTable
        starships={starships}
        onDelete={handleDelete}
        isDeleting={deleteMutation.isPending}
        deletingId={deletingId}
      />
    </div>
  );
};

export default GaragePage;
