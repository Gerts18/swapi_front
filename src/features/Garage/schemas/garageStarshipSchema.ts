import { z } from "zod";
import type { GarageStarship } from "../types/garageTypes";

export const garageStarshipSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  model: z.string().min(3, "El modelo debe tener al menos 3 caracteres"),
  max_atmosphering_speed: z
    .string()
    .min(2, "La velocidad atmosférica máxima debe tener al menos 2 caracteres"),
});

export type GarageStarshipFormValues = z.infer<typeof garageStarshipSchema>;

export const getGarageStarshipDefaultValues = (
  starship?: GarageStarship,
): GarageStarshipFormValues => ({
  name: starship?.name || "",
  model: starship?.model || "",
  max_atmosphering_speed: starship?.max_atmosphering_speed || "",
});
