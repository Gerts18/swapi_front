import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { Save, ArrowLeft, Rocket } from "lucide-react";
import {
  garageStarshipSchema,
  getGarageStarshipDefaultValues,
  type GarageStarshipFormValues,
} from "../schemas/garageStarshipSchema";
import type { GarageStarship } from "../types/garageTypes";
import { useUpdateGarageStarship } from "../hooks/garageHooks";
import { FieldGroup, Field, FieldLabel, FieldError } from "src/components/ui/field";
import { Input } from "src/components/ui/input";
import { Button } from "src/components/ui/button";

interface StarshipGarageEditFormProps {
  starship: GarageStarship;
}

const formFields: Array<{ name: keyof GarageStarshipFormValues; label: string; placeholder: string }> = [
  { name: "name", label: "Nombre de la nave", placeholder: "ej. Halcón Milenario" },
  { name: "model", label: "Modelo", placeholder: "ej. Carguero ligero YT-1300" },
  { name: "max_atmosphering_speed", label: "Velocidad atmosférica máxima", placeholder: "ej. 1050" },
];

export const StarshipGarageEditForm = ({ starship }: StarshipGarageEditFormProps) => {
  const navigate = useNavigate();
  const updateMutation = useUpdateGarageStarship();

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate({ to: "/garage" });
    }
  };

  const form = useForm({
    defaultValues: getGarageStarshipDefaultValues(starship),
    onSubmit: async ({ value }) => {
      const validation = garageStarshipSchema.safeParse(value);
      if (validation.success) {
        await updateMutation.mutateAsync({
          id: starship.id,
          data: validation.data,
        });
        handleBack();
      }
    },
  });

  return (
    <div className="w-full rounded-xl border bg-card p-6 shadow-xs text-card-foreground">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Rocket className="size-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Especificaciones del Garaje</h2>
          <p className="text-xs text-muted-foreground">
            Modifica los valores de {starship.name} (Nave #{starship.id}).
          </p>
        </div>
      </div>

      {updateMutation.isError && (
        <div className="mb-4 p-3 rounded-lg border border-destructive/30 bg-destructive/10 text-destructive text-sm">
          Ocurrió un error al actualizar la nave en el garaje.
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-5">
          {formFields.map(({ name, label, placeholder }) => (
            <form.Field
              key={name}
              name={name}
              validators={{
                onChange: ({ value }) => {
                  const result = garageStarshipSchema.shape[name].safeParse(value);
                  return result.success ? undefined : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => {
                const errors = field.state.meta.errors;
                const isInvalid = errors.length > 0;

                return (
                  <Field data-invalid={isInvalid ? true : undefined}>
                    <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      placeholder={placeholder}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid ? true : undefined}
                    />
                    {isInvalid && (
                      <FieldError>
                        {errors.join(", ")}
                      </FieldError>
                    )}
                  </Field>
                );
              }}
            </form.Field>
          ))}

          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={updateMutation.isPending}
            >
              <ArrowLeft className="size-4 mr-1" />
              Cancelar
            </Button>

            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, isSubmitting]) => (
                <Button
                  type="submit"
                  disabled={!canSubmit || updateMutation.isPending || isSubmitting}
                >
                  <Save className="size-4 mr-1" />
                  {updateMutation.isPending || isSubmitting ? "Guardando..." : "Guardar Nave"}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
};

export default StarshipGarageEditForm;
