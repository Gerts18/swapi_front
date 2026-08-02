import { Link } from '@tanstack/react-router';
import { Rocket, FilmIcon } from 'lucide-react';
import type { Film } from 'src/features/Films/types/filmTypes';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'src/components/ui/table';
import { Button } from 'src/components/ui/button';

interface FilmsTableProps {
  films: Film[];
}

export const FilmsTable = ({ films }: FilmsTableProps) => {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-xs overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40">
            <TableHead className="w-[110px]">Episodio</TableHead>
            <TableHead className="font-semibold">Título</TableHead>
            <TableHead className="font-semibold">Director</TableHead>
            <TableHead className="font-semibold">Fecha de estreno</TableHead>
            <TableHead className="text-right font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {films.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                No se encontraron películas.
              </TableCell>
            </TableRow>
          ) : (
            films.map((film) => (
              <TableRow key={film.episode_id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-mono font-medium text-muted-foreground">
                  Episodio {film.episode_id}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  <div className="flex items-center gap-2">
                    <FilmIcon className="size-4 text-primary shrink-0" />
                    <span>{film.title}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{film.director}</TableCell>
                <TableCell className="text-muted-foreground">{film.release_date}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    render={
                      <Link
                        to="/starships/$filmId"
                        params={{ filmId: String(film.episode_id) }}
                      />
                    }
                  >
                    <Rocket className="size-3.5 mr-1" />
                    Naves espaciales
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

