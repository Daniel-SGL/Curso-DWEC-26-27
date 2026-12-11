import type { Book } from "../types/book";

const VITE_STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? "test-examen-v4:books";
/**
 *  Funcion para guardar los libros en el localstorage
 * @param books Array de libros
 */
export function saveBooks(books: Book[]): boolean {
  try {
    localStorage.setItem(VITE_STORAGE_KEY, JSON.stringify(books));
    return true;
  } catch {
    return false;
  }

}
/**
 *  Funcion para cargar los libros del localstorage
 * @returns Devuelve el array de libros o si no consigue el array de libros devuelve null
 */
export function loadBooks(): Book[] | null {

  const libros = localStorage.getItem(VITE_STORAGE_KEY);

  if (!libros) {
    return null;
  }

  try {
    return JSON.parse(libros) as Book[];
  } catch {
    return null;
  }

}
