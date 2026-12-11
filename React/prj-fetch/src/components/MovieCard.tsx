import { API_URL } from "../services/moviesApi";
import type { Movie } from "../types/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieCard({ movie, onSelect, onDelete }: MovieCardProps) {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-xl shadow-black/25 transition-colors hover:border-amber-400/40">
      <button
        onClick={() => onSelect(movie.id)}
        className="group flex w-full flex-1 cursor-pointer flex-col overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-400"
      >
        <div className="w-full overflow-hidden bg-zinc-950">
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt="Pelis"
            width={300}
            height={450}
            className="mx-auto aspect-2/3 h-auto w-full max-w-80 object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
          />
        </div>

        <div className="w-full p-5">
          <h3 className="text-xl font-bold tracking-tight text-zinc-100 [overflow-wrap:anywhere] group-hover:text-amber-200">
            {movie.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-amber-200/85 tabular-nums">
            {movie.release_date.slice(0, 4)} --- {movie.vote_average.toFixed(1)}
          </p>
        </div>
      </button>
      <div className="flex justify-end border-t border-white/10 px-5 py-3">
        <button
          type="button"
          onClick={() => onDelete(movie.id)}
          aria-label={`Eliminar ${movie.title} de la lista`}
          className="cursor-pointer rounded-lg border border-rose-400/30 px-3 py-2 text-sm font-semibold text-rose-200 transition-colors hover:bg-rose-400/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default MovieCard;
