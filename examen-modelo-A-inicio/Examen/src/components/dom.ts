// @author Daniel Serrano Garcia
// @fecha 20/11/2026
// @modelo A
// Bloque C · Componentes: funciones que reciben datos y DEVUELVEN un elemento.
// No leen el estado ni añaden nada a la página (eso lo hace main.ts).
// Los nombres, parámetros y tipos de retorno son obligatorios: escribe el cuerpo.
// El HTML exacto que debe generar cada una está al principio de style.css.

import { DIFFICULTIES } from "../services/trails";
import type { Trail } from "../types/trail";

// Busca un elemento con querySelector y comprueba que es del tipo pedido.
// Si no existe o no es de ese tipo, lanza un Error con un mensaje claro.
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const item = document.querySelector(selector);
  if (!(item instanceof type)) {
    throw new Error("Por hacer: getElement");
  }
  return item;
}

// <h1> con el texto recibido.
export function createTitle(text: string): HTMLHeadingElement {
  const titulo = document.createElement("h1");
  titulo.textContent = text;
  return titulo;
}

// <input type="search"> con placeholder "Buscar por nombre o provincia".
export function createSearchInput(): HTMLInputElement {
  const search = document.createElement("input");
  search.type = "search";
  search.name = "buscador";
  return search;
}

// <form> con cinco <label>Texto <control></label> (name: name, province, km,
// elevation y difficulty) y un <button type="submit">Añadir ruta</button>.
// El <select> de dificultad lleva una opción "Elige..." con valor "" y una por
// cada valor de DIFFICULTIES (impórtalo de ../services/trails).
// El <p> del error NO va aquí: lo añade main.ts.
export function createTrailForm(): HTMLFormElement {
  const form = document.createElement("form");

  const labelNombre = document.createElement("label");
  labelNombre.textContent = "Nombre";


  const labelProvincia = document.createElement("label");
  labelProvincia.textContent = "Provincia";


  const labelKm = document.createElement("label");
  labelKm.textContent = "Km";


  const labelDesnivel = document.createElement("label");
  labelDesnivel.textContent = "Desnivel (m)";

  const labelDificultad = document.createElement("label");
  labelDificultad.textContent = "Dificultad";

  const selectDificultad = document.createElement("select");
  selectDificultad.textContent = "Elige...";

  const optionFacil = document.createElement("option");
  optionFacil.value = DIFFICULTIES[0];
  optionFacil.textContent = DIFFICULTIES[0];

  const optionMedia = document.createElement("option");
  optionMedia.value = DIFFICULTIES[1];
  optionMedia.textContent = DIFFICULTIES[1];

  const optionDificil = document.createElement("option");
  optionDificil.value = DIFFICULTIES[2];
  optionDificil.textContent = DIFFICULTIES[2];

  selectDificultad.append(optionFacil, optionMedia, optionDificil);

  const inputNombre = document.createElement("input");
  inputNombre.name = "nombre";
  const inputProvincia = document.createElement("input");
  inputProvincia.name = "provincia";
  const inputKm = document.createElement("input");
  inputKm.name = "kilometros";
  const inputDesnivel = document.createElement("input");
  inputDesnivel.name = "desnivel";

  const btnAñadir = document.createElement("button");
  btnAñadir.type = "submit";
  btnAñadir.textContent = "Añadir Ruta";

  const br = document.createElement("br");

  form.append(labelNombre, labelProvincia, labelKm, labelDesnivel, labelDificultad, br, inputNombre, inputProvincia, inputKm, inputDesnivel, selectDificultad, btnAñadir);
  return form;
}

// <ul class="trails"> vacía: render() la rellenará.
export function createList(): HTMLUListElement {
  const ul = document.createElement("ul");
  ul.className = "trails";
  return ul;
}

// Un dato del panel: <p><span>etiqueta</span><strong>valor</strong></p>
export function createStat(label: string, value: string): HTMLParagraphElement {
  const p = document.createElement("p");
  const span = document.createElement("span");
  const strong = document.createElement("strong");

  span.textContent = label;
  strong.textContent = value;
  p.append(span, strong);
  return p;
}

// La tarjeta de una ruta: <li data-id data-difficulty> con img, strong, span,
// small y dos botones (toggle y delete). Mira la tabla del enunciado.
export function createTrailCard(trail: Trail): HTMLLIElement {
  const li = document.createElement("li");
  li.dataset.id = `${trail.id}`;
  li.dataset.difficulty = trail.difficulty;

  const img = document.createElement("img");
  img.src = trail.image;
  img.alt = `Nombre de la ruta: ${trail.name}`;

  const strong = document.createElement("strong");
  strong.textContent = trail.name;

  const span = document.createElement("span");
  span.textContent = `${trail.province} · ${trail.km} km · ${trail.elevation} m`;

  const small = document.createElement("small");
  small.textContent = trail.difficulty;

  const btnToggle = document.createElement("button");
  btnToggle.dataset.action = "Toggle";
  btnToggle.type = "button";
  btnToggle.name = "btnToggle";
  if (trail.done) {
    btnToggle.textContent = "Hecha";
    btnToggle.ariaPressed = "true";
  } else {
    btnToggle.textContent = "Pendiente";
    btnToggle.ariaPressed = "false";
  }

  const btnDelete = document.createElement("button");
  btnDelete.dataset.action = "Delete";
  btnDelete.type = "button";
  btnDelete.name = "btnDelete";
  btnDelete.textContent = "Borrar";

  li.append(img, strong, span, small, btnToggle, btnDelete);
  return li;
};;
