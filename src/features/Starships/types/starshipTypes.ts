export interface Starship{
    name: string
    model: string
    manufacter: string
    cost_in_credits: string
    lenght: string
    max_atmosphering_speed: string
    crew: string
    passengers: string
    cargo_capacity: string
    consumables: string
    hyperdrive_rating: string
    MGLT: string
    starship_class: string
    pilots: string[]
    films: string []
    created: string 
    edited: string 
    url: string
}

export type StarshipsUrls = string[]

export interface StarshipFormValues {
    name: string
    model: string
    max_atmosphering_speed: string
}