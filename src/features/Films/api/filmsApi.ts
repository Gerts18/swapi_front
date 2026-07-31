import { apiClient } from 'src/api/axiosClient'

import type { FilmsResponse } from '../types/filmTypes'

const url = 'films'

export const fetchFilms = async (): Promise<FilmsResponse> => {
    const response = await apiClient.get<FilmsResponse>(url);
    return response.data;
}