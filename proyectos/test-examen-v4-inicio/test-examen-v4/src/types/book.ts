// PASO 1: Tipos
//  ¿ Como va a ser mi libro?

export interface Book {

  readonly id: number;
  title: string;
  author: string;
  year: number;
  cover: string;
  favorite: boolean;

}

export interface AppState {

  books: Book[];
  search: string;

}
