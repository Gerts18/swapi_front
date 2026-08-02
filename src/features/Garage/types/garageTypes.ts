export interface GarageStarship {
  id: number;
  name: string;
  model: string;
  max_atmosphering_speed: string;
  created_at: string;
}

export type GarageStarshipsResponse = GarageStarship[];
