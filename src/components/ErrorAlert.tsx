import { AlertTriangle } from "lucide-react";

interface ErrorAlertProps {
  title?: string;
  message?: string;
  className?: string;
}

export const ErrorAlert = ({
  title = "Ocurrió un error",
  message = "No se pudieron cargar los datos.",
  className = "",
}: ErrorAlertProps) => {
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive ${className}`}>
      <AlertTriangle className="size-5 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h4 className="font-semibold text-sm leading-none">{title}</h4>
        {message && <p className="text-xs opacity-90">{message}</p>}
      </div>
    </div>
  );
};

export default ErrorAlert;
