import './App.css';
import Header from './components/Header';
import MovieList from './components/MovieList';
import { movies } from './data/movies';

/*
  * 1.- Solo puede haber un padre
  * 2.- class se escribe como className
  * 3.- Las {} meten una expresion de TypeScript dentro del JSX
  * 4.- Todas las etiquetas se cierran <img /> <br /> <input /> <p> </p>
  * 5.- Los componentes siempre van en mayusculas <Header /> no se puede poner asi <header />
  * 6.- Todos los atributos de los componentes van en camelCase : onClick, htmlFor, tabIndex
  * */

function App() {
  return (
    <div className='min-h-screen bg-slate-50'>

      <Header title="Cartelera de Peliculas DAW" subtitle='Pelis de la Semana' />
      <main className='min-h-screen bg-slate-50'>

        <MovieList movies={movies} />

      </main>

    </div>
  );
}
export default App;
