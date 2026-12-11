import type { Movie } from "../types/movies";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
};

function MovieList({ movies }: MovieListProps) {

  if (movies.length <= 0) {

    return <p className="text-slate-500"> No hay peliculas que mostrar </p>;

  }

  return (

    <section className="grid gap-4 sm:grid-cols-2 lg:grid:cols-3">

      {

        movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)

      }

    </section>

  );

}

export default MovieList
