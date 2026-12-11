import type { Product } from "../types/product";


export function getElement<T extends Element>(selector: string, type: new () => T): T {

  const element = document.querySelector(selector);
  if (!(element instanceof type)) {

    throw new Error("Error en el selector");

  }

  return element;

}

// componente1 : recibe un texto y devuelve un <h1>

export function createTitle(text: string): HTMLHeadingElement {

  const title = document.createElement("h1");
  title.textContent = text;
  return title;

}

// componente2 : 

export function createSearchInput(): HTMLInputElement {

  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar producto ...";
  return input;

}

// componente 3 : un <ul> vacio

export function createList(): HTMLUListElement {

  return document.createElement("ul");

}

// componente 4 : Recibe un producto y devuelve su li bonito

export function createProductItem(product: Product): HTMLLIElement {

  const li = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = `${product.name} --- ${product.price.toFixed(2)} €`;

  const button = document.createElement("button");
  const buttonFavorite = document.createElement("button");
  button.type = "button";
  buttonFavorite.type = "button";
  button.textContent = "Borrar";
  buttonFavorite.textContent = "⭐";
  buttonFavorite.classList.add("favorite");

  li.append(text, button, buttonFavorite);

  return li;

}

// componente 4 : un footer con nuestro nombre y la hora actual

export function createFooter(text: string): HTMLElement {

  const footer = document.createElement("footer");
  const fecha = new Date();
  footer.textContent = `${text} - ${fecha.getDate()}-${fecha.getMonth()}-${fecha.getFullYear()}`;
  footer.style.background = "grey";
  return footer;

}
