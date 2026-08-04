import { Loader2 } from "lucide-react";

interface LoaderProps {
  message?: string;
  className?: string;
}

export const Loader = ({ message = "Cargando...", className = "" }: LoaderProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 space-y-3 text-muted-foreground ${className}`}>
      <Loader2 className="size-8 animate-spin text-primary" />
      {message && <p className="text-sm font-medium">{message}</p>}
    </div>
  );
};

export default Loader;
