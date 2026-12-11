import type { Movie } from "../types/movies";

type MovieCardProps = {

  movie: Movie;

};

function MovieCard({ movie }: MovieCardProps) {
  const isTop = movie.rating >= 8;

  return (

    <article className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT-C3cCO4589p22ntpN8GNrqkRSsZK40RfD2_xoWVB4KDgi1fGCcGPKqw&s=10"
        alt={movie.title}
        className="h-28 w-auto shrink-0 rounded-lg object-cover"
      />
      <div>
        <h2 className="text-lg font-semibold text-slate-900"> {movie.title} </h2>
        <p className="text-sm text-slate-500"> {movie.year} - {movie.minutes} - {movie.genre} </p>
        <p className="mt-1 text-xl font-bold text-indigo-700"> {movie.rating.toFixed(2)} </p>
        {
          isTop && (

            <span className="mt-1 inline-block rounded-full bg-amber-200 px-3 py-1 text-xs font-medium text-amber-800"> Recomendada </span>

          )
        }
      </div>
    </article>

  );

}

export default MovieCard;
