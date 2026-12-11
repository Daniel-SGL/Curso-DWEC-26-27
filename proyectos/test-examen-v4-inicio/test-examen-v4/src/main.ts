// test-examen-v4 · Mi biblioteca
// Empieza por src/types/book.ts (paso 1) y sigue la hoja del enunciado.
import { createBookItem, createForm, createInput, createParagraph, createTitle, createUlElement, getElement } from "./components/dom";
import { DEFAULT_COVER, initialBooks } from "./services/books";
import { loadBooks, saveBooks } from "./services/storage";
import "./style.css";
import type { AppState, Book } from "./types/book";

// ---------------Declaracion de variables---------------

let state: AppState = { books: loadBooks() ?? initialBooks.slice(), search: "" };
const divApp = getElement("#app", HTMLDivElement);
const title = createTitle("Mi biblioteca", "h1");
const inputSearch = createInput("Buscar por libro o autor", "text", "search");
const booksUl = createUlElement();
const bookForm = createForm();
const paragraph = createParagraph();

const storageMessage = document.createElement("p");
storageMessage.setAttribute("role", "status");


// ---------------Declaracion de funciones---------------

function render(): void {

  const maxBooks = state.books.length;

  const visibles = state.books.filter(b => b.title.trim().toLowerCase().includes(state.search) || b.author.trim().toLowerCase().includes(state.search));

  paragraph.textContent = `Mostrando ${visibles.length} de ${maxBooks} · Favoritos: ${state.books.reduce((acc, b) => b.favorite ? acc + 1 : acc, 0)}`;

  booksUl.replaceChildren(...visibles.map(b => createBookItem(b, onToggleFavorite, onDelete)));
  saveBooks([...state.books]);
}

function onToggleFavorite(id: number): void {

  state = { ...state, books: state.books.map(b => b.id === id ? { ...b, favorite: !b.favorite } : b) };
  saveBooks([...state.books]);
  render();

}

function onDelete(id: number): void {

  state = { ...state, books: state.books.filter(b => b.id !== id) };
  saveBooks([...state.books]);
  render();

}

// ---------------Declaracion de eventos---------------

inputSearch.addEventListener("input", () => {

  state = { ...state, search: inputSearch.value.trim().toLowerCase() };
  render();

});

bookForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const data = new FormData(bookForm);

  const title = String(data.get("title")).trim();
  const author = String(data.get("author")).trim();
  const year = Number(data.get("year"));
  const cover = DEFAULT_COVER;
  const newId = Math.max(0, ...state.books.map(b => b.id)) + 1;

  if (title === '' || author === '' || year === 0) {
    throw new Error("Campos del formulario incompletos");
  }

  const newBook: Book = { id: newId, title, author, year, cover, favorite: false };

  state = { ...state, books: [...state.books, newBook] };
  saveBooks([...state.books]);

  bookForm.reset();
  render();

});

// ---------------Inicio de la aplicacion---------------

divApp.append(title, inputSearch, bookForm, storageMessage, paragraph, booksUl);
render();
