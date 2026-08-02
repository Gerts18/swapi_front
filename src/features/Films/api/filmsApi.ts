import { apiClient } from 'src/api/axiosClient'

import type { FilmsResponse, Film } from '../types/filmTypes'

const url = 'films'

export const fetchFilms = async (): Promise<FilmsResponse> => {
    const response = await apiClient.get<FilmsResponse>(url);
    return response.data;
}

// export const getFilm = async (id: string): Promise<Film> => {
//     const response = await apiClient.get<Film>(`${url}/${id}`)
//     return response.data
// }