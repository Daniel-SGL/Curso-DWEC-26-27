// @author Daniel Serrano Garcia
// @fecha 20/11/2026
// @modelo A
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

export interface Hiker {
  name: string;
  age: number;
  email?: string;
}

// Fallaba porque le faltaba age
export const guide: Hiker = { name: "Lucía", age: 12 };

// Fallaba porque se le estaba intentando pasar un string a una constante que solo puede almacenar datos de tipo number
export const groupSize: number = 12;

// Fallaba porque podia ser undefined
export function emailDomain(hiker: Hiker): string {
  return hiker.email === undefined ? "Este correo no tiene dominio" : hiker.email?.split("@")[1];
}

// Fallaba porque en el reduce no se habia indicado el tipo que iba a devolver
export function totalAge(hikers: Hiker[]): number {
  return hikers.reduce((sum, hiker) => sum + hiker.age, 0);
}

// Fallaba porque no se habia especificado el tipo
export function hikerLabel(hiker: Hiker) {
  return `${hiker.name} (${hiker.age} años)`;
}
