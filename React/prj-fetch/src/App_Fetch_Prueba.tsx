import "./App.css";

/*
 * Promesas:
 * Tienen tres estados:
 * 1.- Pendiente (pending)
 * 2.- Rechazada (rejected)
 * 3.- Cumplida (fulfilled)
 * */

function App() {
  fetch("http://192.168.50.119:1492/api/movies")
    .then((response) => {
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      return response.json();
    })
    .then((data) => console.log(data.results))
    .catch((error) =>
      console.log(`No se han podido cargar las peliculas ${error.mensage}`),
    );

  return (
    <>
      <h1>Ejemplo Fetch</h1>
    </>
  );
}
export default App;
