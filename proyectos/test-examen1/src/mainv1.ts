import { createList, createProductItem, createSearchInput, createTitle, getElement } from './components/dom'
import { products } from './services/products'
import './style.css'
import type { Product } from './types/product';

// ------------------------- declaraciones de variables ------------------------- 

const app = getElement("#app", HTMLDivElement);

// Creamos el input y la lista

const searchInput = createSearchInput()

const list = createList()





// ------------------------- declaracion de funciones ------------------------- 












// -------------------------  inicio de la aplicaciones ------------------------- 

app.append(createTitle("Productos: "), searchInput, list)

// Hacemos un map de cada producto <li>
// y usaremos replaceChildren para reemplazar todos los elementos que tenga la lista(list)

// list.replaceChildren(...products.map(createProductItem))

// pinta los productos que reciba

function paint(products: readonly Product[]): void {

  const items = products.map((product) => {

    const item = createProductItem(product)
    return item

  })

  list.replaceChildren(...items)

}

// Funcion que se ejecuta con cada pulsacion de tecla que le de

searchInput.addEventListener("input", () => {

  const text = searchInput.value.trim().toLowerCase()

  paint(products.filter((p) => p.name.toLowerCase().includes(text)))

})

paint(products)
