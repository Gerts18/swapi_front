import { z } from "zod";
import type { Starship } from "../types/starshipTypes";

export const starshipSchema = z.object({
  name: z.string().min(3, "Name must be 3 characters or more"),
  model: z.string().min(3, "Model must be 3 characters or more"),
  max_atmosphering_speed: z
    .string()
    .min(2, "Max atmosphering speed  must be 2 characters or more"),
});

export type StarshipFormValues = z.infer<typeof starshipSchema>;

export const getStarshipDefaultValues = (
  starship?: Starship,
): StarshipFormValues => ({
  name: starship?.name || "",
  model: starship?.model || "",
  max_atmosphering_speed: starship?.max_atmosphering_speed || "",
});
