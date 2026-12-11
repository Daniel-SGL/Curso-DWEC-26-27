import { useEffect, useState } from "react";
import { API_URL, getMovie } from "../services/moviesApi";
import type { Movie } from "../types/movie";

type MovieDetailProps = {
  id: number;
  onClose: () => void;
};

function MovieDetail({ id, onClose }: MovieDetailProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getMovie(id, controller.signal)
      .then((data) => setMovie(data))
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : "Error desconocido");
      });
    return () => controller.abort();
  }, [id]);

  return (
    <aside className="max-w-4xl space-y-5">
      <button
        type="button"
        onClick={onClose}
        className="cursor-pointer rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-200 transition-colors before:mr-2 before:content-['←'] hover:bg-amber-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        Volver
      </button>
      {error && (
        <p className="rounded-xl border border-rose-400/30 bg-rose-950/60 p-4 text-sm text-rose-200">
          {error}
        </p>
      )}

      {!error && movie && (
        <div className="grid gap-6 rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-xl shadow-black/25 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-8">
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt={`Pelicula: ${movie.title}`}
            width={200}
            height={300}
            className="mx-auto aspect-2/3 h-auto w-full max-w-56 rounded-xl bg-zinc-950 object-cover shadow-lg shadow-black/30"
          />
          <div>
            <h2 className="text-3xl font-black tracking-tight text-amber-50 [overflow-wrap:anywhere] sm:text-4xl">
              {movie.title}
            </h2>
            <p className="mt-3 text-sm font-medium text-amber-200 sm:text-base">
              Estreno: {movie.release_date.slice(0, 4)} 📅 Nota:{" "}
              {movie.vote_average.toFixed(1)}
            </p>
            <section className="mt-5 rounded-xl border border-white/10 border-l-2 border-l-amber-400/70 bg-zinc-950/60 p-4 sm:p-5">
              <h3 className="text-xs font-bold tracking-widest text-amber-200 uppercase">
                Sinopsis
              </h3>
              <p className="mt-2 text-sm leading-relaxed wrap-break-word text-zinc-300 sm:text-base">
                {movie.overview}
              </p>
            </section>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetail;
