import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { Save, ArrowLeft, Rocket } from "lucide-react";
import {
  starshipSchema,
  getStarshipDefaultValues,
  type StarshipFormValues,
} from "../schemas/starshipSchema";
import type { Starship } from "../types/starshipTypes";
import { FieldGroup, Field, FieldLabel, FieldError } from "src/components/ui/field";
import { Input } from "src/components/ui/input";
import { Button } from "src/components/ui/button";
import { createStarship } from "../api/starshipApi";

interface StarshipEditFormProps {
  starship: Starship;
}

const formFields: Array<{ name: keyof StarshipFormValues; label: string; placeholder: string }> = [
  { name: "name", label: "Nombre de la nave", placeholder: "ej. Halcón Milenario" },
  { name: "model", label: "Modelo", placeholder: "ej. Carguero ligero YT-1300" },
  { name: "max_atmosphering_speed", label: "Velocidad atmosférica máxima", placeholder: "ej. 1050" },
];

const StarshipEditForm = ({ starship }: StarshipEditFormProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else if (starship.films?.[0]) {
      const filmId = starship.films[0].split("/").filter(Boolean).pop();
      if (filmId) {
        navigate({ to: "/starships/$filmId", params: { filmId } });
        return;
      }
      navigate({ to: "/films" });
    } else {
      navigate({ to: "/films" });
    }
  };

  const form = useForm({
    defaultValues: getStarshipDefaultValues(starship),
    onSubmit: async ({ value }) => {
      const validation = starshipSchema.safeParse(value);
      if (validation.success) {
        console.log("Sending starship data to backend:", validation.data);
        await createStarship(validation.data);    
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
          <h2 className="text-lg font-semibold tracking-tight">Especificaciones Técnicas</h2>
          <p className="text-xs text-muted-foreground">
            Modifica los valores de {starship.name}.
          </p>
        </div>
      </div>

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
                  const result = starshipSchema.shape[name].safeParse(value);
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
            >
              <ArrowLeft className="size-4 mr-1" />
              Cancelar
            </Button>

            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, isSubmitting]) => (
                <Button type="submit" disabled={!canSubmit}>
                  <Save className="size-4 mr-1" />
                  {isSubmitting ? "Guardando..." : "Guardar Nave"}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
};

export default StarshipEditForm;



