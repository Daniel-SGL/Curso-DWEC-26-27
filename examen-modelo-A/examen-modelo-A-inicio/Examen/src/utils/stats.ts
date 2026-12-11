// @author Daniel Serrano Garcia
// @fecha 20/11/2026
// @modelo A
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no tocan el DOM, no leen el estado y no modifican la lista.
// Cada función devuelve ahora un valor provisional para que la app arranque.

import type { Trail } from "../types/trail";

// B1 · Suma de los km de todas las rutas. Lista vacía: 0.
export function totalKm(trails: readonly Trail[]): number {
  return trails.reduce((acc, trails) => acc + trails.km, 0); // TODO
}

// B2 · Desnivel medio redondeado al entero más cercano. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Esta funcion devuelve la elevacion media de todas las rutas disponibles
 * @param trails Es un array de Trail
 * @returns Devuelve un number
 */
export function averageElevation(trails: readonly Trail[]): number {
  const media = Math.round(trails.reduce((acc, trails) => acc + trails.elevation, 0) / trails.length);
  return trails.length === 0 ? 0 : media;// TODO
}

// B3 · La ruta con más desnivel. Empate: la primera. Lista vacía: undefined.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Devuelve la ruta con mas desnivel
 * @param trails Es un array de Trail
 * @returns Devuelve un trail o undefined
 */
export function hardestTrail(trails: readonly Trail[]): Trail | undefined {
  const trailsCopia = [...trails];
  trailsCopia.toSorted((p1, p2) => p2.elevation - p1.elevation);
  const trail: Trail | undefined = trailsCopia[trailsCopia.length - 1];
  return trail;
}

// B4 · Rutas cuyo nombre o provincia contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
export function searchTrails(trails: readonly Trail[], text: string): Trail[] {
  return trails.filter(p => p.name.toLowerCase().includes(text.trim().toLowerCase()) || p.province.toLowerCase().includes(text.trim().toLowerCase()));
}

// B5 · Provincias sin repetir (usa un Set), ordenadas alfabéticamente.
export function uniqueProvinces(trails: readonly Trail[]): string[] {
  let provinciasUnicas = new Set<string>;
  trails.forEach(p => provinciasUnicas.add(p.province));
  const provincias = [...provinciasUnicas];
  provincias.sort();
  return provincias;
}
