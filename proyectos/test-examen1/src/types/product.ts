
// Tipos para mis productos

export interface Product {

  readonly id: number; // El id no cambia nunca
  name: string;
  price: number;
  favorite: boolean;

}

export interface NewProduct {

  name: string;
  price: number;

}
