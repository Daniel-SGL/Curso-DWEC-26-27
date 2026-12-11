

// A.- El dato

import { products } from "./services/products";

state = { products: [{ id: 1, name: "raton", favorite: false }] }

  // B.- El DOM

  < ul id = "lista-productos" >
    <li>
    <span>raton 19.40 </span>
      < button data - action="favorite" data - id="1" > favorito < /button> / / data - es un dataset con el valor que yo quiera
        < button data - action="delete" data - id="1" > borrar </button>
          </li>
          < li >
          <span>teclado 29.40 </span>
            < button data - action="favorite" data - id="2" > favorito < /button> / / data - es un dataset con el valor que yo quiera
              < button data - action="delete" data - id="2" > borrar </button>
                </li>
                </ul>

// para añadir un data-set a un nodo u objeto del dom usamos objeto.dataset.nombre_del_dataset = "valor_del_dataset"
button.dataset.action = "favorite"
button.dataset.id = "1"

// C. El listener escucha y colocamos casi siempre en un nodo padre que englobe a todos los hijos que quiero escuchar

const list = document.getElementById("lista-productos")

list.addEventListener("click"(event) => {

  // esto se ejecutara solo cuando se produzca el evento...

})

// closest <--- muy importante y simboliza el objeto mas proximo... que tenga tal cosa... (<lo que pongo aqui es lo que busca>)
const button = xxxxxxx.target.
// como ya tengo el boton le puedo sacar su id

const id = Number(button.dataset.id) // lee data-id="el numero que he pulsado y lo convertimos a number"

if (button.dataset.action === "favorite") {

  // llamo a una funcion que cambia el valor que tenga ese boton. A la funcion la llamare con el nombre Dispatch
  dispatch({ type: "favorite", id }) // hacer el cambio

}

// la funcion dispatch coge el parametro, lo busca en mi data y le cambia el valor

function dispatch(action: Action): void {

  state = reducer(state, action) // <--- cambia el dato en la DATA principal
  render() // <--- renderizo todo con la nueva data (repintamos el nodo por pantalla)

}
