import "./style.css";
import { createCard, getElement } from "./components/dom";
import { products } from "./services/products";
import { mountClickCounter } from "./utils/counter";


// const h1Product = document.createElement("h1");
//
// const divProducts = getElement("#products", HTMLDivElement);
//
// h1Product.classList.add("h1Product");
// h1Product.textContent = "Titulo h1Product";
//
// divProducts.append(h1Product);
//
// // un li con todos los productos que tengo
//
// const listProduct = document.createElement("ul");
//
// // for (const product of products) {
// //
// //   const liProduct = document.createElement("li")
// //   liProduct.textContent = `Nombre: ${product.name} - Precio: ${product.price} - Stock: ${product.stock}`
// //
// //   listProduct.append(liProduct);
// //
// // }

const app = getElement("#products", HTMLDivElement);

const ulProducts = document.createElement("ul");

// for (const product of products) {
//
//   ulProducts.append(createCard(product))
//
// }

// v2

ulProducts.append(...products.map(createCard))

const liTotal = document.createElement("li")
liTotal.classList.add("card")
liTotal.classList.add("total")
const totalStrongText = document.createElement("strong")

totalStrongText.textContent = "Total: "
liTotal.append(totalStrongText)

const totalStrong = document.createElement("strong")
totalStrong.textContent = String(products.reduce((acc, p) => acc += p.price, 0))
totalStrong.classList.add("card-price")
liTotal.append(totalStrong)


ulProducts.append(liTotal)

app.append(ulProducts);

const section = document.createElement("section")

const btnClicks = document.createElement("button")
const btnReset = document.createElement("button")

btnClicks.textContent = "Clicks: 0"
btnReset.textContent = "Reset"

section.append(btnClicks, btnReset)

app.append(document.createElement("hr"))

app.append(section)

app.append(document.createElement("hr"))

mountClickCounter(btnClicks, btnReset)


/* 
  * .append --> al final
  * .prepend --> al principio
  * .before --> justo antes de
  * .after --> justo despues de
  * .replaceWith(nuevo) --> en lugar de
  *
  * */
