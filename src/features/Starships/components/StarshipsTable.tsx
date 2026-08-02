import { Link } from '@tanstack/react-router';
import { Rocket, Wrench } from 'lucide-react';
import type { Starship } from 'src/features/Starships/types/starshipTypes';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'src/components/ui/table';
import { Button } from 'src/components/ui/button';

interface StarshipsTableProps {
  starships: {
    data?: Starship;
    isLoading: boolean;
    isError: boolean;
  }[];
}

export const StarshipsTable = ({ starships }: StarshipsTableProps) => {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-xs overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40">
            <TableHead className="font-semibold">Nombre</TableHead>
            <TableHead className="font-semibold">Modelo</TableHead>
            <TableHead className="font-semibold">Velocidad atmosférica máx.</TableHead>
            <TableHead className="text-right font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {starships.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                No se encontraron naves espaciales.
              </TableCell>
            </TableRow>
          ) : (
            starships.map((item, index) => {
              if (item.isLoading) {
                return (
                  <TableRow key={index}>
                    <TableCell colSpan={4} className="h-12 text-center text-muted-foreground animate-pulse">
                      Cargando nave espacial...
                    </TableCell>
                  </TableRow>
                );
              }

              if (item.isError || !item.data) {
                return (
                  <TableRow key={index}>
                    <TableCell colSpan={4} className="h-12 text-center text-destructive">
                      Error al cargar la nave espacial.
                    </TableCell>
                  </TableRow>
                );
              }

              const starship = item.data;
              const starshipId = starship.url.split('/').filter(Boolean).pop() ?? '';

              return (
                <TableRow key={starship.url} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <Rocket className="size-4 text-primary shrink-0" />
                      <span>{starship.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{starship.model}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">
                    {starship.max_atmosphering_speed}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="default"
                      render={
                        <Link
                          to="/starships/edit/$starshipId"
                          params={{ starshipId }}
                        />
                      }
                    >
                      <Wrench className="size-3.5 mr-1" />
                      Añadir al garaje
                    </Button>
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

