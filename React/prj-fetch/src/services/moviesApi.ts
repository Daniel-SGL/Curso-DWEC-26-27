import type { Movie, MoviesResponse } from "../types/movie";

export const API_URL = "http://192.168.50.119:1492";

export async function getMovies(
  signal: AbortSignal,
): Promise<Movie[]> {
  const response = await fetch(`${API_URL}/api/movies`, { signal });
  if (!response.ok) throw new Error("No se pudieron cargar las películas");
  const data: MoviesResponse = await response.json();
  return data.results;
}

export async function getMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, { signal });
  if (!response.ok)
    throw new Error(`Error: ${response.status} : Pelicula no encontrada`);
  const movie: Movie = await response.json();
  return movie;
}
