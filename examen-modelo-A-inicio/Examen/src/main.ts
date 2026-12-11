// @author Daniel Serrano Garcia
// @fecha 20/11/2026
// @modelo A
// Estado, render() y eventos. Regla: un evento cambia el estado,
// guarda si cambia la lista y llama a render(). Nunca toca la pantalla.

import { createList, createSearchInput, createStat, createTitle, createTrailCard, createTrailForm, getElement } from "./components/dom";
import { initialTrails } from "./services/trails";
import "./style.css";
import type { AppState } from "./types/trail";
import { averageElevation, hardestTrail, searchTrails, totalKm, uniqueProvinces } from "./utils/stats";

// ---------------------------------------------------------------------
// Bloque C · Montaje: crea los elementos fijos y añádelos a #app UNA vez,
// en este orden: título, buscador, formulario (con su <p> de error al
// final), <p class="counter">, <section class="stats"> y la lista.
// ---------------------------------------------------------------------

const app = getElement("#app", HTMLDivElement);
const title = createTitle("Rutas de senderismo");
const search = createSearchInput();
const form = createTrailForm();
const p = document.createElement("p");
p.className = "counter";
const section = document.createElement("section");
section.className = "stats";
const list = createList();

app.append(title, search, form, p, section, list);

// ---------------------------------------------------------------------
// Bloque C · Estado: let state: AppState = { ... }
// ---------------------------------------------------------------------
let state: AppState = { trails: [...initialTrails], search: "" };
// ---------------------------------------------------------------------
// Bloque C · render(): lista, contador y panel.
// ---------------------------------------------------------------------
// README Habia usado chatgpt para buscar la solucion de porque se me duplicaban los elementos al realizar el render pero como la solucion que utilizamos en clase es diferente no la he aplicado
function render() {

  const maxCard = initialTrails.length;

  list.replaceChildren(...state.trails.map(createTrailCard));

  p.textContent = `Mostrando ${state.trails.length} de ${maxCard} rutas · Hechas: ${state.trails.filter(r => r.done).length}`;

  const kilometrosTotales = createStat("Kilometros", `${totalKm(state.trails)}`);
  const desnivelMedio = createStat("Desnivel Medio", `${averageElevation(state.trails)}`);
  const ruta = createStat("Ruta mas dura", `${hardestTrail(state.trails)?.name} (${hardestTrail(state.trails)?.elevation} m)`);
  const provincias = createStat("Provincias", `${uniqueProvinces(state.trails).length}`);

  section.replaceChildren(kilometrosTotales, desnivelMedio, ruta, provincias);
}
// ---------------------------------------------------------------------
// Bloque D · Eventos de la lista (delegación) y buscador.
// ---------------------------------------------------------------------

list.addEventListener("click", (event) => {

  if (!(event.target instanceof Element)) return;

  const btnDelete = event.target.closest('button[data-action="delete"]');
  if (!(btnDelete instanceof HTMLButtonElement)) return;

  const card = event.target.closest('li');
  if (!(card instanceof HTMLLIElement)) return;

  const id = Number(card.dataset.id);

  state = { trails: [...state.trails.filter(r => r.id !== id)], search: state.search };
  render();

});

search.addEventListener("input", () => {

  state = {
    trails: searchTrails([...state.trails], state.search), search: search.value
  };
  render();
});

// ---------------------------------------------------------------------
// Bloque E · Formulario de alta.
// ---------------------------------------------------------------------

form.addEventListener("submit", () => {

  // const data = new FormData(form);
  // const nombre = String(data.get("nombre")).trim();
  // const provincia = String(data.get("provincia")).trim();
  // const kilometros = Number(data.get("kilometros"));
  // const desnivel = Number(data.get("desnivel"));
  // const dificultad = String(data.get("dificultad")).trim();
  //
  // const trail = { name: nombre, province: provincia, km: kilometros };
  //
  // form.reset();
});

// Al final: render();
render();
