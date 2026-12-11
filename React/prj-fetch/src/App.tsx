import { useState, useEffect } from "react";
import type { Movie } from "./types/movie";
import { getMovies } from "./services/moviesApi";
import { PacmanLoader } from "react-spinners";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

function App() {
  // estados basicos
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // estado que guarde el id que seleccione
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (error) {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error ? error.message : "Error en la conexion",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    // antes de salir del efecto... limpiamos la respuesta con abort
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((p) => p.id !== id));
  }

  return (
    <div>
      <main>
        <h1>
          Cartelera
        </h1>
        {loading && (
          <div>
            <PacmanLoader />
          </div>
        )}
        {error && (
          <p>
            {error}
          </p>
        )}
        {!loading &&
          !error &&
          (selectedId === null ? (
            <MovieList
              movies={movies}
              onSelect={setSelectedId}
              onDelete={handleDelete}
            />
          ) : (
            <MovieDetail id={selectedId} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}

export default App;
