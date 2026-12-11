import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieList({ movies, onSelect, onDelete }: MovieListProps) {
  return (
    <section>
      <search>
        <form>
          <div>
            <label>
              Buscar por titulo
            </label>
            <input
              id="q"
              name="q"
              type="search"
            />
            <button
              type="submit"
            >
              Buscar
            </button>
          </div>
        </form>
      </search>
      <p>
        {movies.length}
      </p>
      <ul>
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
