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
    <div className="min-h-dvh bg-zinc-950 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_38rem)] text-zinc-100">
      <main className="mx-auto max-w-[100rem] px-3 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8">
        <h1 className="mb-5 text-4xl font-black tracking-tighter text-amber-50 after:mt-2 after:block after:h-1 after:w-10 after:rounded-full after:bg-amber-400 sm:mb-6 sm:text-5xl">
          Cartelera
        </h1>
        {loading && (
          <div className="grid min-h-40 place-items-center rounded-2xl border border-white/10 bg-zinc-900/80">
            <PacmanLoader color="#f59e0b" />
          </div>
        )}
        {error && (
          <p className="rounded-xl border border-rose-400/30 bg-rose-950/60 p-4 text-sm text-rose-200">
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
