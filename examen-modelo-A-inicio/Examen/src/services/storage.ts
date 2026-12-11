// @author Daniel Serrano Garcia
// @fecha 20/11/2026
// @modelo A
// Bloque F · Guardar y cargar la lista en localStorage.

import type { Trail } from "../types/trail";

const KEY = "examen-modelo-a:trails"; // clave obligatoria

// Guarda la lista como texto JSON con la clave KEY.
export function saveTrails(trails: readonly Trail[]): void {
  localStorage.setItem(KEY, JSON.stringify(trails));
}

// Devuelve la lista guardada, o null si no hay nada, si el JSON está roto
// (try/catch) o si lo guardado no es un array (Array.isArray).
export function loadTrails(): Trail[] | null {
  try {
    const trails = localStorage.getItem(KEY);
    if (!trails) {
      return null;
    } else {
      return JSON.parse(trails) as Trail[];
    }
  } catch {
    throw new Error("Ha habido un error al cargar los datos del localstorage");
  }
}
