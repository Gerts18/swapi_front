import { Link } from "@tanstack/react-router";
import { Pencil, Trash2, Rocket } from "lucide-react";
import type { GarageStarship } from "../types/garageTypes";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "src/components/ui/table";
import { Button } from "src/components/ui/button";

interface GarageTableProps {
  starships: GarageStarship[];
  onDelete: (id: number) => void;
  isDeleting: boolean;
  deletingId?: number | null;
}

export const GarageTable = ({
  starships,
  onDelete,
  isDeleting,
  deletingId,
}: GarageTableProps) => {
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-xs overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40">
            <TableHead className="w-[80px] font-semibold">ID</TableHead>
            <TableHead className="font-semibold">Nombre</TableHead>
            <TableHead className="font-semibold">Modelo</TableHead>
            <TableHead className="font-semibold">
              Velocidad atmosférica máx.
            </TableHead>
            <TableHead className="font-semibold">Fecha de creación</TableHead>
            <TableHead className="text-right font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {starships.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center text-muted-foreground"
              >
                No hay naves guardadas en el garaje.
              </TableCell>
            </TableRow>
          ) : (
            starships.map((starship) => {
              const isThisDeleting = isDeleting && deletingId === starship.id;

              return (
                <TableRow
                  key={starship.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    #{starship.id}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <Rocket className="size-4 text-primary shrink-0" />
                      <span>{starship.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {starship.model}
                  </TableCell>
                  <TableCell className="font-mono text-muted-foreground">
                    {starship.max_atmosphering_speed}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(starship.created_at)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        type="button"
                        render={
                          <Link
                            to="/garage/edit/$starshipId"
                            params={{ starshipId: starship.id.toString() }}
                          />
                        }
                      >
                        <Pencil className="size-3.5 mr-1" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        type="button"
                        disabled={isThisDeleting}
                        onClick={() => onDelete(starship.id)}
                      >
                        <Trash2 className="size-3.5 mr-1" />
                        {isThisDeleting ? "Eliminando..." : "Eliminar"}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

