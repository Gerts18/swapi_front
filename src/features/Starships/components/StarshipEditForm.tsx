import { useForm } from "@tanstack/react-form";
import { starshipSchema, getStarshipDefaultValues, type StarshipFormValues } from "../schemas/starshipSchema";
import type { Starship } from "../types/starshipTypes";

interface StarshipEditFormProps {
  starship: Starship;
}

const formFields: Array<{ name: keyof StarshipFormValues; label: string }> = [
  { name: "name", label: "Name" },
  { name: "model", label: "Model" },
  { name: "max_atmosphering_speed", label: "Max Atmosphering Speed" },
];

const StarshipEditForm = ({ starship }: StarshipEditFormProps) => {
  const form = useForm({
    defaultValues: getStarshipDefaultValues(starship),
    onSubmit: async ({ value }) => {
      const validation = starshipSchema.safeParse(value);
      if (validation.success) {
        console.log("Sending starship data to backend:", validation.data);
        alert(`Starship "${validation.data.name}" saved! Check console log.`);
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "400px" }}
    >
      {formFields.map(({ name, label }) => (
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
          {(field) => (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <label htmlFor={field.name}>{label}:</label>
              <input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors.length > 0 && (
                <span style={{ color: "red", fontSize: "0.8rem" }}>
                  {field.state.meta.errors.join(", ")}
                </span>
              )}
            </div>
          )}
        </form.Field>
      ))}

      <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
        {([canSubmit, isSubmitting]) => (
          <button type="submit" disabled={!canSubmit} style={{ marginTop: "0.5rem", padding: "0.5rem" }}>
            {isSubmitting ? "Saving..." : "Save Starship"}
          </button>
        )}
      </form.Subscribe>
    </form>
  );
};

export default StarshipEditForm;
