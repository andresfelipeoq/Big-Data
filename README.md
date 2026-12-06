<div align="center">

# Big Data

**Sitio web interactivo sobre conceptos, arquitecturas, procesamiento y calidad de datos masivos.**

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero

</div>

---

## Descripción

Página web dinámica y responsive, en azul, rosa y plateado, donde cada tema es un botón desplegable. Cada subtema explica qué es y por qué seguirá siendo importante hacia el futuro. La cabecera incluye una corriente de datos animada y un contador de registros en vivo.

## Temas

| N.º | Tema |
|---|---|
| 1 | Conceptos y aplicaciones del Big Data |
| 2 | Entorno del Big Data y Herramientas de Procesamiento |
| 3 | Procesamiento y Análisis de Datos Masivos |
| 4 | Aplicaciones de IA para el procesamiento de datos |

## Tecnologías utilizadas

Proyecto construido con **HTML5**, **CSS3** y **JavaScript** puro, sin librerías ni frameworks.

### HTML

| Elemento | Uso |
|---|---|
| `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>` | Estructura base del documento |
| `<meta charset>` y `<meta name="viewport">` | Codificación y diseño responsive |
| `<title>`, `<link>`, `<script src>` | Título, hoja de estilos, fuentes y script |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetas semánticas |
| `<h1>`, `<h2>`, `<h3>`, `<p>`, `<span>`, `<b>` | Títulos, párrafos y texto |
| `<button>` e `<input type="search">` | Botones desplegables y buscador |
| `<canvas>` | Fondo animado de la cabecera |
| Atributos `aria-expanded`, `aria-controls`, `aria-label`, `aria-live`, `aria-hidden` | Accesibilidad |
| Atributos `data-*`, `id` y `class` | Datos personalizados e identificación |

### CSS

- **Selectores:** de elemento, de clase, de id, de atributo (`[aria-expanded=true]`), descendiente, hijo y `:not()`, y pseudoclases como `:hover` y `:focus-visible`.
- **Variables personalizadas** en `:root` (`--bg`, `--ink`, `--a`, `--b`, `--line`) usadas con `var()`.
- **Diseño:** Flexbox, CSS Grid (`repeat`, `auto-fill`, `minmax`), `position` (`sticky`, `relative`, `absolute`) y `overflow`.
- **Responsive:** `@media (max-width)` y la función `clamp()` para tamaños de texto.
- **Efectos:** `transition`, `transform`, `linear-gradient`, `box-shadow`, `border-image`, `grid-template-rows` animado para el despliegue y animación con `@keyframes`.
- **Accesibilidad:** `@media (prefers-reduced-motion)`.
- **Fuentes:** Google Fonts con tipografías alternativas.

### JavaScript

- **Variables y constantes:** `const` y `let`.
- **Estructuras de datos:** arreglo `DATA` con objetos y arreglos anidados para los temas y subtemas.
- **Funciones:** funciones flecha y funciones declaradas.
- **Cadenas:** plantillas literales (template literals).
- **Arreglos:** `map`, `forEach`, `join`, `includes`, `Array.from`.
- **DOM:** `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `classList.toggle`, `dataset`, `setAttribute`, `innerHTML`, `textContent` y `scrollIntoView`.
- **Eventos:** `addEventListener` (`click`, `input`, `mousemove`, `resize`) con delegación de eventos.
- **Canvas API:** `getContext("2d")`, `clearRect`, `fillRect` y `requestAnimationFrame`.
- **Otros:** `setInterval`, `Math.random`, `Math.sin`, `Math.hypot`, `toLocaleString`, `matchMedia` y una función `esc` que escapa caracteres especiales antes de insertar texto.

## Estructura

```text
big-data/
├── index.html     Estructura de la página
├── styles.css     Estilos, variables y diseño responsive
├── script.js      Datos de los temas y comportamiento
└── README.md      Documentación
```

## Editar el contenido

El texto está en el arreglo `DATA` de `script.js`. Cada subtema tiene esta forma:

```js
L("Nombre del subtema", "Qué es", "Por qué importa hacia el futuro")
```

---

<div align="center">

*Los datos son el nuevo petróleo; la calidad es su refinería.*

</div>
