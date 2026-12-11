import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieList({ movies, onSelect, onDelete }: MovieListProps) {
  return (
    <section className="space-y-4">
      <div className="grid gap-2 rounded-xl border border-white/10 bg-zinc-900/85 p-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-4">
        <search className="block">
          <form>
            <div className="grid max-w-xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-3">
              <label
                htmlFor="q"
                className="col-span-2 text-sm font-semibold text-zinc-200 sm:col-span-1"
              >
                Buscar por titulo
              </label>
              <input
                id="q"
                name="q"
                type="search"
                className="min-w-0 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/40"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                Buscar
              </button>
            </div>
          </form>
        </search>
        <p className="w-fit rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-200 tabular-nums">
          {movies.length}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4 xl:grid-cols-6 2xl:grid-cols-8">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
