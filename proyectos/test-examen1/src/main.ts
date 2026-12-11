import { createFooter, createList, createProductItem, createSearchInput, createTitle, getElement } from './components/dom';
import { products } from './services/products';
import './style.css';
import type { Product } from './types/product';

// ------------------------- declaraciones de variables ------------------------- 

const app = getElement("#app", HTMLDivElement);

// Creamos el input y la lista

const searchInput = createSearchInput();

const list = createList();

// La libreta original
interface AppState {

  products: readonly Product[];
  search: string;

}

// 1.- Estado de la libreta. (usamos let para modificarlo:)

let state: AppState = { products, search: "" };



// ------------------------- declaracion de funciones ------------------------- 


function deleteProduct(id: number): void {
  state = { ...state, products: state.products.filter(p => p.id !== id) };
  // Crear una funcion que guarde en el LocalStorage nuestro productos
  render();
}

function toggleFavorite(id: number): void {
  state = {
    ...state,
    products: state.products.map(p => p.id === id ? { ...p, favorite: !p.favorite } : p),
  };
  // Crear una funcion que guarde en el LocalStorage nuestro productos
  render();
}

function render(): void {

  const text = state.search.trim().toLowerCase();
  const visible = state.products.filter(p => p.name.toLowerCase().includes(text));

  const items = visible.map(product => createProductItem(product, toggleFavorite, deleteProduct));
  list.replaceChildren(...items);
}





// -------------------------  inicio de la aplicaciones ------------------------- 

app.append(createTitle("Productos: "), searchInput, list, createFooter("Daniel Serrano Garcia"));

// Hacemos un map de cada producto <li>
// y usaremos replaceChildren para reemplazar todos los elementos que tenga la lista(list)

// list.replaceChildren(...products.map(createProductItem))

// pinta los productos que reciba

// 2.- El render de la libreta y la copia en la pantalla

// -------------------------  Eventos ------------------------- 

searchInput.addEventListener("input", () => {

  state = { ...state, search: searchInput.value.trim().toLowerCase() };
  render();

});

render();




/*
  * 1. Tipos       ---- ¿Como es?
  * 2. Datos       ---- ¿Con que empiezo?
  * 3. Componentes ---- ¿Como se dibuja una?
  * 4. Estado      ---- ¿Que puede cambiar?
  * 5. render()    ---- estado --> pantalla
  * 6. Eventos     ---- cambio el estado --> render()
  *
    * Yo quiero quitar 1 ----> lista.filter(x => x.id !== id)
    * Cambiar 1          ----> lista.map(x => x.id === id ? {...x, sudadera: roja} : x)
    * Añadir 1           ----> [...lista, nuevoElemento]
  *
  * */
