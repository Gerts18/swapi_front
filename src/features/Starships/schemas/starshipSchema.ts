import { z } from "zod";
import type { Starship } from "../types/starshipTypes";

export const starshipSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  model: z.string().min(3, "El modelo debe tener al menos 3 caracteres"),
  max_atmosphering_speed: z
    .string()
    .min(2, "La velocidad atmosférica máxima debe tener al menos 2 caracteres"),
});


export type StarshipFormValues = z.infer<typeof starshipSchema>;

export const getStarshipDefaultValues = (
  starship?: Starship,
): StarshipFormValues => ({
  name: starship?.name || "",
  model: starship?.model || "",
  max_atmosphering_speed: starship?.max_atmosphering_speed || "",
});
