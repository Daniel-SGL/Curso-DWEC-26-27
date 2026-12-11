# Desarrollo Web en Entorno Cliente · Curso 2026–2027

Repositorio de [Daniel-SGL](https://github.com/Daniel-SGL) para el módulo de Desarrollo Web en Entorno Cliente (DWEC). Recoge los apuntes, ejercicios y proyectos del curso: desde los primeros ejemplos con JavaScript hasta aplicaciones con TypeScript, React y consumo de una API.

## Apuntes y ejercicios

| Carpeta | Contenido |
| --- | --- |
| [`apuntes/00_tema_introduccion`](apuntes/00_tema_introduccion/) | Fundamentos de JavaScript: tipos, variables, comparaciones y condicionales. |
| [`apuntes/01_entorno_vite`](apuntes/01_entorno_vite/) | Primer proyecto con Vite y ejemplos de JavaScript en el navegador. |
| [`apuntes/02_array_y_estructuras`](apuntes/02_array_y_estructuras/) | Ejercicios de arrays y estructuras de datos con TypeScript. |
| [`ejercicios/01-bucles`](ejercicios/01-bucles/) | Prácticas de bucles organizadas en funciones auxiliares. |
| [`ejercicios/repaso-01-02`](ejercicios/repaso-01-02/) | Diez ejercicios para repasar los dos primeros bloques. |

## Proyectos con TypeScript

| Proyecto | Contenido |
| --- | --- |
| [`tienda`](proyectos/tienda/) | Ejercicios sobre un catálogo de productos: filtros, búsquedas, precios, existencias y carrito. Incluye prácticas de DOM, colecciones y una lista de tareas. |
| [`notas`](proyectos/notas/) | Prácticas de manipulación del DOM, componentes reutilizables y tratamiento de notas de estudiantes. |
| [`test-examen1`](proyectos/test-examen1/) | Simulacro con un catálogo de productos; incluye dos versiones del archivo principal. |
| [`test-examen-v4`](proyectos/test-examen-v4-inicio/test-examen-v4/) | Material de partida para una biblioteca de libros, con portadas y almacenamiento local. |

## Proyectos con React

| Proyecto | Contenido |
| --- | --- |
| [`prj-basic1`](React/prj-basic1/) | Cartelera con datos locales para practicar JSX, componentes y props. |
| [`prj-basic2`](React/prj-basic2/) | Contador para practicar estado y eventos. |
| [`prj-basic3`](React/prj-basic3/) | Ejemplos de formularios, pantalla de acceso y componentes de tareas. |
| [`prj-tareas`](React/prj-tareas/) | Proyecto en desarrollo con cabecera y un componente de tablero de tareas. |
| [`prj-fetch`](React/prj-fetch/) | Cartelera que consume una API con `fetch`. Incluye estados de carga y error, eliminación del listado en memoria y una vista de detalle con sinopsis. La interfaz está estilizada con Tailwind CSS y se adapta a móvil y escritorio. |

### API de `prj-fetch`

La aplicación consulta `GET /api/movies` para el listado y `GET /api/movies/:id` para el detalle. El servidor no está incluido en el repositorio. La URL base se define en [`src/services/moviesApi.ts`](React/prj-fetch/src/services/moviesApi.ts) y apunta a una red local: si no tienes acceso a ella, necesitarás una API compatible y cambiar esa URL. El formulario del buscador aún no filtra el listado.

## Examen modelo A

El ejercicio está planteado como una aplicación de rutas de senderismo. Se conserva tanto el punto de partida como la versión trabajada:

- [Proyecto inicial](examen-modelo-A-inicio/Examen/)
- [Versión trabajada](examen-modelo-A/examen-modelo-A-inicio/Examen/)
- [Material comprimido (`.zip`)](examen-modelo-A.zip)

## Cómo ejecutar los proyectos

Necesitas Git, npm y una versión de Node.js compatible con Vite 8. Se recomienda Node.js 24 LTS. Cada proyecto tiene su propio `package.json`: instala las dependencias desde su carpeta, no desde la raíz.

```bash
git clone https://github.com/Daniel-SGL/Curso-DWEC-26-27.git
cd Curso-DWEC-26-27/React/prj-fetch
npm ci
npm run dev
```

Abre la URL que muestre Vite en la terminal. Cambia `React/prj-fetch` por la carpeta del proyecto que quieras arrancar. Para generar una compilación de producción, usa `npm run build`; en los proyectos de React, `npm run lint` ejecuta ESLint.

Los ejemplos de introducción a JavaScript no usan Vite. Desde la raíz del repositorio, ejecútalos con `node apuntes/00_tema_introduccion/ejercicio1.js`.

### Estado de las prácticas

Algunas prácticas se conservan en desarrollo. En la última revisión, `prj-basic2`, `prj-basic3`, `prj-tareas`, `notas` y `test-examen1` presentaban errores de TypeScript al ejecutar `npm run build`.

## Licencia

Consulta la [licencia GNU GPL v3](LICENSE) del repositorio.
