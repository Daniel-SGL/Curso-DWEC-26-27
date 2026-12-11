import type { Book } from "../types/book";

export function getElement<T extends Element>(id: string, type: new () => T): T {

  const item = document.querySelector(id);
  if (!(item instanceof type)) {
    throw new Error("Error en la seleccion de tipos");
  }
  return item;

}


export function createInput(text: string, type: string, name: string): HTMLInputElement {

  const input = document.createElement("input");
  input.type = type;
  input.name = name;
  input.placeholder = text;
  return input;

}

export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"): HTMLElement {

  const title = document.createElement(type);
  title.textContent = text;
  return title;

}

export function createForm(): HTMLFormElement {

  const form = document.createElement("form");

  form.noValidate = true;

  const inputTitle = createInput("Titulo", "text", "title");
  const inputAuthor = createInput("Autor", "text", "author");
  const inputYear = createInput("Año", "number", "year");

  inputTitle.required = true;
  inputAuthor.required = true;
  inputYear.required = true;

  const btnAdd = document.createElement("button");

  btnAdd.textContent = "Añadir";
  btnAdd.type = "submit";

  form.append(inputTitle, inputAuthor, inputYear, btnAdd);
  return form;

}

export function createParagraph(): HTMLParagraphElement {

  return document.createElement("p");

}

// necesito un UL para pintar con li todos los libros

export function createUlElement(): HTMLUListElement {

  const ul = document.createElement("ul");
  ul.className = "catalog";
  return ul;

}

export function createBookItem(book: Book, onToggleFavorite: (id: number) => void, onDelete: (id: number) => void): HTMLLIElement {

  const li = document.createElement("li");
  const strongTitle = document.createElement("strong");
  const coverImg = document.createElement("img");
  const spanAuthorYear = document.createElement("span");
  const btnFavorite = document.createElement("button");
  const btnDelete = document.createElement("button");

  strongTitle.textContent = book.title;

  coverImg.src = book.cover;
  coverImg.alt = "Portada de titulo";

  spanAuthorYear.textContent = `${book.author} · ${book.year}`;

  btnFavorite.type = "button";
  btnDelete.type = "button";

  btnFavorite.textContent = book.favorite ? "🌟Favorite" : "⭐Favorite";
  btnDelete.textContent = "Borrar";

  btnFavorite.addEventListener("click", () => onToggleFavorite(book.id));
  btnDelete.addEventListener("click", () => onDelete(book.id));

  li.append(coverImg, strongTitle, spanAuthorYear, btnFavorite, btnDelete);

  return li;

}
