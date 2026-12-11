<div align="center">

# 💻 Desarrollo Web en Entorno Cliente

**DWEC · Curso 2026–2027 · [Daniel-SGL](https://github.com/Daniel-SGL)**

De los primeros ejercicios con JavaScript a una cartelera en React que consume una API.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)

[Apuntes y ejercicios](#apuntes-y-ejercicios) · [TypeScript](#proyectos-con-typescript) · [React](#proyectos-con-react) · [Examen](#examen-modelo-a) · [Cómo empezar](#cómo-empezar)

</div>

---

## Apuntes y ejercicios

| Paso | Material | Qué se practica |
| :---: | --- | --- |
| **01** | [Introducción a JavaScript](apuntes/00_tema_introduccion/) | Variables, tipos, comparaciones y condicionales. |
| **02** | [Primer entorno con Vite](apuntes/01_entorno_vite/) | Ejecutar JavaScript en el navegador con un servidor de desarrollo. |
| **03** | [Arrays y estructuras](apuntes/02_array_y_estructuras/) | Trabajar con colecciones de datos en TypeScript. |
| **04** | [Bucles](ejercicios/01-bucles/) | Resolver ejercicios con bucles y funciones auxiliares. |
| **05** | [Repaso 01–02](ejercicios/repaso-01-02/) | Diez ejercicios para repasar los dos primeros bloques. |

## Proyectos con TypeScript

| Proyecto | Qué encontrarás |
| --- | --- |
| 🛒 [Tienda](proyectos/tienda/) | Catálogo de productos, filtros, precios, existencias y carrito. Incluye ejercicios de DOM y una lista de tareas. |
| 📝 [Notas](proyectos/notas/) | Manipulación del DOM, componentes reutilizables y tratamiento de notas de estudiantes. |
| 📦 [Test de examen 1](proyectos/test-examen1/) | Simulacro con un catálogo de productos y dos versiones del archivo principal. |
| 📚 [Test de examen v4](proyectos/test-examen-v4-inicio/test-examen-v4/) | Proyecto inicial de una biblioteca de libros con portadas y almacenamiento local. |

## Proyectos con React

| Proyecto | Qué encontrarás |
| --- | --- |
| 🎞️ [`prj-basic1`](React/prj-basic1/) | Cartelera con datos locales para practicar JSX, componentes y props. |
| 🔢 [`prj-basic2`](React/prj-basic2/) | Contador para practicar estado y eventos. |
| 🧩 [`prj-basic3`](React/prj-basic3/) | Ejemplos de formularios, pantalla de acceso y componentes de tareas. |
| ✅ [`prj-tareas`](React/prj-tareas/) | Cabecera y componente de tablero de tareas en desarrollo. |
| 🍿 [`prj-fetch`](React/prj-fetch/) | Cartelera conectada a una API y estilizada con Tailwind CSS. |

### 🍿 En detalle: la cartelera

1. **Cargar películas:** consulta `GET /api/movies` y muestra un indicador de carga o un mensaje de error.
2. **Abrir una ficha:** consulta `GET /api/movies/:id` y muestra el cartel, el año, la nota y la sinopsis.
3. **Eliminar del listado:** quita la película de la vista, sin modificar los datos del servidor.

La interfaz se adapta a móvil y escritorio. El formulario de búsqueda es visual: todavía no filtra el listado.

> [!IMPORTANT]
> La API no está incluida en el repositorio. La URL base de [`moviesApi.ts`](React/prj-fetch/src/services/moviesApi.ts) apunta a una red local. Si no tienes acceso a ella, necesitarás una API compatible y cambiar esa URL.

## Examen modelo A

🥾 **Rutas de senderismo.** El repositorio conserva el punto de partida y la versión trabajada para poder compararlos.

[📂 Proyecto inicial](examen-modelo-A-inicio/Examen/) · [🛠️ Versión trabajada](examen-modelo-A/examen-modelo-A-inicio/Examen/) · [📦 Descargar ZIP](examen-modelo-A.zip)

## Cómo empezar

**Requisitos:** Git, npm y una versión de Node.js compatible con Vite 8 (se recomienda Node.js 24 LTS).

Para arrancar la cartelera:

```bash
git clone https://github.com/Daniel-SGL/Curso-DWEC-26-27.git
cd Curso-DWEC-26-27/React/prj-fetch
npm ci
npm run dev
```

Abre la URL que Vite indique en la terminal. Para probar otro proyecto, cambia `React/prj-fetch` por su carpeta: cada proyecto tiene su propio `package.json`.

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Genera la compilación de producción. |
| `npm run lint` | Ejecuta ESLint en los proyectos de React. |
| `node apuntes/00_tema_introduccion/ejercicio1.js` | Ejecuta el primer ejercicio de JavaScript desde la raíz, sin Vite. |

> [!NOTE]
> Algunas prácticas siguen en desarrollo. En la última revisión, `prj-basic2`, `prj-basic3`, `prj-tareas`, `notas` y `test-examen1` presentaban errores de TypeScript al compilar.

---

[Licencia GNU GPL v3](LICENSE)
