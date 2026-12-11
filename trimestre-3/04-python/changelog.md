# Changelog: Python, tercer trimestre (`04-python`)

| Campo | Valor |
|-------|-------|
| **Fecha** | 10/12/2026 (jueves) |
| **Commit** | `5.3.4.1-1 - code: ./trimestre-3/04-python/ improve UI/IX` |
| **Tipo** | `code` |
| **Alcance** | `./trimestre-3/04-python/` (`index.html`, `style.css`, `main.js`) |
| **Autor** | santiagoencodigo |
| **Despliegue** | GitHub Pages (solo frontend, sin servidor propio) |

```text
5.3.4.1-1 - code: ./trimestre-3/04-python/ improve UI/IX
```

```bash
git add trimestre-3/04-python/
git commit -m "5.3.4.1-1 - code: ./trimestre-3/04-python/ improve UI/IX"
```

---

## Tabla de contenido

### Accesos rápidos

| Quiero saber... | Ir a |
|-----------------|------|
| Qué se hizo en este commit | [1. Resumen del commit](#1-resumen-del-commit) |
| Cómo está organizada la carpeta | [2. Estructura de archivos](#2-estructura-de-archivos) |
| Cómo se conectan las piezas | [3. Arquitectura general](#3-arquitectura-general) |
| Cómo está armado el HTML | [4. `index.html` por bloques](#4-indexhtml-por-bloques) |
| Qué hace cada clase y variable CSS | [5. `style.css` por clases](#5-stylecss-por-clases) |
| Qué hace cada función de JavaScript | [6. `main.js` por funciones](#6-mainjs-por-funciones) |
| Cómo se ejecuta Python en el navegador | [7. Flujo de ejecución de un ejercicio](#7-flujo-de-ejecución-de-un-ejercicio) |
| Qué datos personales se quitaron | [8. Privacidad: saneamiento del código mostrado](#8-privacidad-saneamiento-del-código-mostrado) |
| Qué problemas hubo y cómo se resolvieron | [10. Problemáticas encontradas](#10-problemáticas-encontradas) |
| Qué se probó y qué no | [11. Pruebas realizadas](#11-pruebas-realizadas) |
| Cómo agrego ejercicios, archivos o módulos | [13. Cómo extender la página](#13-cómo-extender-la-página) |
| Índice de funciones y métodos | [14. Índice rápido de funciones y métodos](#14-índice-rápido-de-funciones-y-métodos) |
| Índice de clases CSS | [15. Índice rápido de clases CSS](#15-índice-rápido-de-clases-css) |
| Índice de variables CSS | [16. Índice de variables CSS](#16-índice-de-variables-css) |

### Índice completo

- [1. Resumen del commit](#1-resumen-del-commit)
  - [1.1 Cambios por categoría](#11-cambios-por-categoría)
    - [Agregado](#agregado)
    - [Cambiado](#cambiado)
    - [Corregido durante el desarrollo](#corregido-durante-el-desarrollo)
    - [Eliminado / privacidad](#eliminado--privacidad)
- [2. Estructura de archivos](#2-estructura-de-archivos)
  - [2.1 Árbol de la carpeta](#21-árbol-de-la-carpeta)
  - [2.2 Qué hace cada archivo](#22-qué-hace-cada-archivo)
  - [2.3 Rutas relativas hacia el resto del sitio](#23-rutas-relativas-hacia-el-resto-del-sitio)
  - [2.4 Dependencias externas (CDN)](#24-dependencias-externas-cdn)
- [3. Arquitectura general](#3-arquitectura-general)
  - [3.1 Capas](#31-capas)
  - [3.2 Orden de carga de scripts](#32-orden-de-carga-de-scripts)
  - [3.3 Qué se ejecuta en `DOMContentLoaded`](#33-qué-se-ejecuta-en-domcontentloaded)
- [4. `index.html` por bloques](#4-indexhtml-por-bloques)
  - [4.1 Cabecera y metadatos](#41-cabecera-y-metadatos)
  - [4.2 Script anti-parpadeo del tema](#42-script-anti-parpadeo-del-tema)
  - [4.3 Navbar (mismo markup que `trimestre-1`)](#43-navbar-mismo-markup-que-trimestre-1)
  - [4.4 Hero con consola](#44-hero-con-consola)
  - [4.5 Ruta de aprendizaje](#45-ruta-de-aprendizaje)
  - [4.6 Zona de módulos y barra fija](#46-zona-de-módulos-y-barra-fija)
  - [4.7 Estructura de un módulo](#47-estructura-de-un-módulo)
  - [4.8 Pestañas de Bootstrap (los cinco elementos de la POO)](#48-pestañas-de-bootstrap-los-cinco-elementos-de-la-poo)
  - [4.9 Puntos de montaje del explorador](#49-puntos-de-montaje-del-explorador)
  - [4.10 Modal del buscador](#410-modal-del-buscador)
- [5. `style.css` por clases](#5-stylecss-por-clases)
  - [5.1 Tokens: la base de los dos temas](#51-tokens-la-base-de-los-dos-temas)
  - [5.2 Puente con Bootstrap](#52-puente-con-bootstrap)
  - [5.3 Base y accesibilidad](#53-base-y-accesibilidad)
  - [5.4 Navbar](#54-navbar)
  - [5.5 Interruptor de tema (`.theme-switch`)](#55-interruptor-de-tema-theme-switch)
  - [5.6 Hero](#56-hero)
  - [5.7 Botones](#57-botones)
  - [5.8 Paneles, callouts y tablas](#58-paneles-callouts-y-tablas)
  - [5.9 Bloques de código estáticos (`.codebox`)](#59-bloques-de-código-estáticos-codebox)
  - [5.10 Ruta de aprendizaje](#510-ruta-de-aprendizaje)
  - [5.11 Barra de módulos (`.modbar`)](#511-barra-de-módulos-modbar)
  - [5.12 Cabecera de módulo y acentos](#512-cabecera-de-módulo-y-acentos)
  - [5.13 Componentes de POO](#513-componentes-de-poo)
  - [5.14 Componentes de Módulos](#514-componentes-de-módulos)
  - [5.15 Explorador de archivos](#515-explorador-de-archivos)
  - [5.16 Consola](#516-consola)
  - [5.17 Resaltado de sintaxis](#517-resaltado-de-sintaxis)
  - [5.18 Apariciones y movimiento reducido](#518-apariciones-y-movimiento-reducido)
  - [5.19 Puntos de corte (responsividad)](#519-puntos-de-corte-responsividad)
- [6. `main.js` por funciones](#6-mainjs-por-funciones)
  - [6.1 Estructura del archivo](#61-estructura-del-archivo)
  - [6.2 Configuración](#62-configuración)
  - [6.3 `SOURCES`: una sola copia del código](#63-sources-una-sola-copia-del-código)
  - [6.4 `MODULES`: el modelo de datos](#64-modules-el-modelo-de-datos)
  - [6.5 Utilidades](#65-utilidades)
    - [Atajos de selección](#atajos-de-selección)
    - [`esc(text)`](#esctext)
    - [`norm(text)`](#normtext)
    - [`copyText(text)`](#copytexttext)
    - [`highlight(codeEl, text)`](#highlightcodeel-text)
  - [6.6 `initTheme()`](#66-inittheme)
  - [6.7 `initScrollUI()`](#67-initscrollui)
  - [6.8 `initReveal()`](#68-initreveal)
  - [6.9 `initSpy()`](#69-initspy)
  - [6.10 `initHero()`](#610-inithero)
  - [6.11 `initStaticCode()`](#611-initstaticcode)
  - [6.12 `HARNESS`: el programa en Python que ejecuta los ejercicios](#612-harness-el-programa-en-python-que-ejecuta-los-ejercicios)
  - [6.13 Objeto `Py`: carga y ejecución](#613-objeto-py-carga-y-ejecución)
    - [`Py.setStatus(status)`](#pysetstatusstatus)
    - [`Py.loadScript(src)`](#pyloadscriptsrc)
    - [`Py.load()`](#pyload)
    - [`Py.run(moduleId, fileName, answers, seed)`](#pyrunmoduleid-filename-answers-seed)
  - [6.14 Clase `Explorer`](#614-clase-explorer)
    - [`constructor` y estado de la consola](#constructor-y-estado-de-la-consola)
    - [`bind()`: delegación de eventos](#bind-delegación-de-eventos)
    - [`selectFile(i)`](#selectfilei)
    - [`start()`, `submit()` y `execute()`](#start-submit-y-execute)
    - [`renderTerm()`](#renderterm)
  - [6.15 `initExplorers()`](#615-initexplorers)
  - [6.16 `initSearch()`](#616-initsearch)
- [7. Flujo de ejecución de un ejercicio](#7-flujo-de-ejecución-de-un-ejercicio)
  - [7.1 Por qué la consola repite el programa](#71-por-qué-la-consola-repite-el-programa)
  - [7.2 Ejemplo real: `1_condicionales.py`, ejercicio 3 (número mayor)](#72-ejemplo-real-1_condicionalespy-ejercicio-3-número-mayor)
  - [7.3 Diagrama](#73-diagrama)
- [8. Privacidad: saneamiento del código mostrado](#8-privacidad-saneamiento-del-código-mostrado)
- [9. Accesibilidad](#9-accesibilidad)
- [10. Problemáticas encontradas](#10-problemáticas-encontradas)
  - [10.1 En la implementación](#101-en-la-implementación)
  - [10.2 Detectados en las capturas de pantalla](#102-detectados-en-las-capturas-de-pantalla)
  - [10.3 En los ejercicios de Python](#103-en-los-ejercicios-de-python)
  - [10.4 De proceso y archivos](#104-de-proceso-y-archivos)
- [11. Pruebas realizadas](#11-pruebas-realizadas)
- [12. Limitaciones conocidas y pendientes](#12-limitaciones-conocidas-y-pendientes)
- [13. Cómo extender la página](#13-cómo-extender-la-página)
  - [13.1 Agregar un ejercicio a un archivo](#131-agregar-un-ejercicio-a-un-archivo)
  - [13.2 Agregar un archivo `.py`](#132-agregar-un-archivo-py)
  - [13.3 Agregar un módulo nuevo](#133-agregar-un-módulo-nuevo)
  - [13.4 Cambiar la paleta](#134-cambiar-la-paleta)
- [14. Índice rápido de funciones y métodos](#14-índice-rápido-de-funciones-y-métodos)
- [15. Índice rápido de clases CSS](#15-índice-rápido-de-clases-css)
- [16. Índice de variables CSS](#16-índice-de-variables-css)
- [17. Referencias](#17-referencias)

---

## 1. Resumen del commit

Este commit convierte la carpeta `04-python` en una página web completa para estudiar y ejecutar los ejercicios de Python del tercer trimestre. La página toma como base la teoría de los `README.md` de cada módulo y el código de los 12 archivos `.py`, y los presenta con un diseño inspirado en python.org, con tema claro y oscuro, animaciones y un explorador de código donde cada ejercicio **se ejecuta dentro del navegador**.

En cifras:

| Medida | Valor |
|--------|-------|
| Archivos entregados | 3 (`index.html`, `style.css`, `main.js`) |
| Líneas de código | 4.524 (incluye el código Python embebido) |
| Módulos | 3 (Algoritmia, POO, Módulos) |
| Archivos Python mostrados y ejecutables | 12 |
| Ejercicios y escenarios con datos de ejemplo | 50 |
| Librerías externas | 4 (Bootstrap, Bootstrap Icons, Prism, Pyodide) |
| Emojis usados | 0 (todos los íconos son de Bootstrap Icons) |

### 1.1 Cambios por categoría

#### Agregado

- **`index.html`**: navbar de `trimestre-1` con rutas ajustadas a `../../`, interruptor de tema, hero con consola animada, ruta de aprendizaje, barra fija de módulos, tres secciones de módulo con su teoría, buscador en modal de Bootstrap, footer, botón para volver arriba y barra de progreso de lectura.
- **`style.css`**: sistema de variables (tokens) para tema claro y oscuro, componentes propios (paneles, callouts, tablas, bloques de código, UML, árboles de jerarquía, mapa de importaciones), explorador de archivos, consola, resaltado de sintaxis por variables y reglas para movimiento reducido.
- **`main.js`**: datos de los módulos, código fuente embebido, ejecución de Python con Pyodide, consola con `input()` interactivo, explorador de archivos, buscador, tema, animaciones y utilidades.
- Ejecución de Python **en el navegador**, compatible con GitHub Pages.
- Entrada de datos por teclado (`input()`) dentro de una consola propia, sin ventanas `prompt()`.

#### Cambiado

- `index.html`, `style.css` y `main.js` aparecían como archivos sin versionar (`U`) en la estructura de la carpeta; este commit los deja con contenido definitivo.
- Los módulos se muestran en el orden de estudio (**Algoritmia, POO, Módulos**) y no en el orden numérico de las carpetas (`02`, `01`, `03`).

#### Corregido durante el desarrollo

- Línea de la ruta de aprendizaje desalineada respecto a los círculos numerados.
- Bloques de código estáticos sin margen interno por una regla CSS que se pisaba a sí misma.
- Enlace "Saltar al contenido" visible fuera de contexto en capturas.
- Barra de módulos cortada en pantallas de 390 px.

#### Eliminado / privacidad

- Encabezados con nombre, ficha, fecha y programa de los `.py` mostrados en la página.
- Notas personales al final de `poo-1.py` y `poo-2.py`.
- Credenciales y datos de contacto reales de los ejemplos, reemplazados por datos ficticios.

---

## 2. Estructura de archivos

### 2.1 Árbol de la carpeta

```text
analisis-y-desarrollo-de-software/
└── trimestre-3/
    └── 04-python/
        ├── index.html            # nuevo: estructura, teoría y puntos de montaje
        ├── style.css             # nuevo: diseño, temas y componentes
        ├── main.js               # nuevo: datos, código Python embebido y lógica
        ├── README.md             # este archivo
        ├── 01-poo/
        │   ├── README.md
        │   ├── usuario.py
        │   ├── modulo.py
        │   ├── poo-1.py
        │   └── poo-2.py
        ├── 02-algoritmia/
        │   ├── README.md
        │   ├── 1_condicionales.py
        │   ├── 2_operadores.py
        │   └── 3_listas.py
        └── 03-modulos/
            ├── README.md
            ├── calculadora.py
            ├── ejercicios_y_datos.py
            ├── modulo.py
            ├── modulo-datos.py
            └── modulo-tablas.py
```

> Las carpetas `01-poo`, `02-algoritmia` y `03-modulos` **no se modifican** en este commit. La página usa una copia saneada de sus `.py` dentro de `main.js`.

### 2.2 Qué hace cada archivo

| Archivo | Líneas | Tamaño | Responsabilidad |
|---------|--------|--------|-----------------|
| `index.html` | 1.150 | 69,3 KB | Contenido estático: navbar, hero, teoría de los tres módulos, puntos de montaje del explorador, modal del buscador y orden de carga de scripts. |
| `style.css` | 1.159 | 44,2 KB | Tokens de color, temas, componentes, responsividad, resaltado de sintaxis y movimiento reducido. |
| `main.js` | 2.215 | 78,6 KB | Código Python embebido (`SOURCES`), datos (`MODULES`), Pyodide, explorador, consola, buscador y utilidades. |

### 2.3 Rutas relativas hacia el resto del sitio

La página vive dos niveles por debajo de la raíz del repositorio, por eso las rutas del navbar de `trimestre-1` se ajustaron:

| Destino | En `trimestre-1/index.html` | En `04-python/index.html` |
|---------|-----------------------------|---------------------------|
| Inicio del proyecto | `../index.html` | `../../index.html` |
| Otros trimestres | `../trimestre-N/index.html` | `../../trimestre-N/index.html` |
| Mapa de sitio | `../sitemap.html` | `../../sitemap.html` |
| Logo y favicon | `../trimestre-4/.../1-person-icon.svg` | `../../trimestre-4/.../1-person-icon.svg` |
| Enlaces internos (`#inicio`, `#proyectos`, `#footer`) | igual | igual |

### 2.4 Dependencias externas (CDN)

| Librería | Versión | Para qué se usa |
|----------|---------|-----------------|
| Bootstrap (CSS y JS) | 5.3.3 | Navbar colapsable, dropdown, pestañas (`pill`), modal del buscador y variables de tema `data-bs-theme`. |
| Bootstrap Icons | 1.11.3 | Todos los íconos de la interfaz. |
| Prism | 1.29.0 | Resaltado de Python y Bash, y números de línea. |
| Pyodide | 0.26.4 (Python 3.12) | Intérprete de Python compilado a WebAssembly. |
| Google Fonts | Fira Sans y Fira Code | Tipografía de interfaz y de código. |

---

## 3. Arquitectura general

### 3.1 Capas

```text
index.html  ──►  contenido estático + puntos de montaje (<div class="explorer" data-module="...">)
    │
    ├─►  style.css  ──►  tokens (variables) ──► componentes ──► responsividad
    │
    └─►  main.js
            ├─ SOURCES   código Python (una sola copia: se muestra y se ejecuta)
            ├─ MODULES   módulos, archivos, resúmenes y ejercicios con respuestas de ejemplo
            ├─ Py        carga de Pyodide + ejecución (harness en Python)
            ├─ Explorer  clase que dibuja archivos, código, ejercicios y consola
            └─ init*()   tema, scroll, apariciones, scrollspy, hero, buscador
```

### 3.2 Orden de carga de scripts

El orden importa: Prism debe existir antes de que `main.js` resalte código, y Bootstrap antes de crear el modal.

```html
<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- Prism: se resalta manualmente desde main.js -->
<script>window.Prism = window.Prism || {}; window.Prism.manual = true;</script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-core.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-python.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-bash.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/line-numbers/prism-line-numbers.min.js"></script>

<!-- Lógica de la página (contenido, explorador y ejecución de Python) -->
<script src="./main.js"></script>
```

### 3.3 Qué se ejecuta en `DOMContentLoaded`

function init() {
    initTheme();
    initScrollUI();
    initReveal();
    initSpy();
    initStaticCode();
    initExplorers();
    initSearch();
    initHero();
}
```javascript
function init() {
    initTheme();
    initScrollUI();
    initReveal();
    initSpy();
    initStaticCode();
    initExplorers();
    initSearch();
    initHero();
}
```

Cada función `init*` es independiente: si una falla (por ejemplo, el navegador no soporta `IntersectionObserver`), las demás siguen funcionando.

---

## 4. `index.html` por bloques

### 4.1 Cabecera y metadatos

El `<head>` define el idioma (`lang="es"`), `data-bs-theme="light"` como valor inicial, metadatos para buscadores y redes (`description`, `keywords`, `og:*`, `theme-color`), el favicon (el mismo SVG del resto del sitio) y las hojas de estilo en este orden: fuentes, Bootstrap, Bootstrap Icons, números de línea de Prism y por último `style.css` (así tus reglas siempre ganan a las de Bootstrap).

### 4.2 Script anti-parpadeo del tema

Se ejecuta **antes de pintar nada** y lee la preferencia guardada. Si no hay ninguna, usa la del sistema operativo.

```html
<!-- Anti-FOUC: aplica el tema guardado antes de pintar -->
<script>
    try {
        var saved = localStorage.getItem('adso-python-theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-bs-theme', saved || (prefersDark ? 'dark' : 'light'));
    } catch (e) { }
</script>
```

| Línea | Qué hace |
|-------|----------|
| `localStorage.getItem('adso-python-theme')` | Recupera `light` o `dark` si el usuario ya eligió. |
| `matchMedia('(prefers-color-scheme: dark)')` | Respeta el modo del sistema la primera vez. |
| `setAttribute('data-bs-theme', ...)` | Activa a la vez las variables de Bootstrap y las propias. |
| `try { ... } catch (e) { }` | Si el navegador bloquea `localStorage`, la página sigue funcionando. |

### 4.3 Navbar (mismo markup que `trimestre-1`)

Se conservaron las clases `main-header`, `nav-container`, `nav-logo`, `nav-logo-img` y `nav-toggle`, y los mismos enlaces (Inicio, Trimestres, Proyectos, Mapa de sitio, Footer). Hay dos añadidos:

1. `data-bs-theme="dark"` en el `<nav>`: la barra es oscura en ambos temas, y Bootstrap ajusta solo el color del botón hamburguesa y del dropdown.
2. Un `<li>` final con el interruptor de tema.

```html
<li class="nav-item ms-md-2 mt-2 mt-md-0 px-2 px-md-0">
    <button class="theme-switch" id="themeSwitch" type="button" role="switch"
        aria-checked="false" aria-label="Modo oscuro" title="Cambiar entre tema claro y oscuro">
        <i class="bi bi-sun-fill theme-switch__sun" aria-hidden="true"></i>
        <i class="bi bi-moon-stars-fill theme-switch__moon" aria-hidden="true"></i>
        <span class="theme-switch__knob" aria-hidden="true"></span>
    </button>
</li>
```

`role="switch"` y `aria-checked` hacen que un lector de pantalla lo anuncie como interruptor. `main.js` actualiza `aria-checked` en cada cambio.

### 4.4 Hero con consola

```html
<div class="hero-console__bar" aria-hidden="true">
    <span><i class="bi bi-terminal"></i>Consola de Python</span>
    <span>3.12</span>
</div>
<pre class="hero-console__body" id="heroConsole" aria-hidden="true"></pre>
```

La consola está vacía en el HTML: `initHero()` la rellena escribiendo carácter por carácter. Como esa animación no es información para un lector de pantalla, el contenedor lleva `role="img"` con un `aria-label` que describe el ejemplo, y la consola interna `aria-hidden="true"`.

### 4.5 Ruta de aprendizaje

Tres enlaces (`.route-step`) con un círculo numerado y una línea (`.route-track`) que se rellena al entrar en pantalla. La numeración es una secuencia real (1, 2, 3), por eso se usan números.

```html
<div class="route reveal" id="routeSteps">
    <div class="route-track" aria-hidden="true"><span></span></div>

    <a class="route-step" href="#algoritmia">
        <span class="route-step__num" aria-hidden="true">1</span>
        <h3>Algoritmia y lógica</h3>
        <p>Condicionales, operadores, listas y tuplas, con menús interactivos hechos con
            <code>input()</code> y <code>print()</code>.</p>
        <code>02-algoritmia/</code>
        <span class="route-step__link">Ir al módulo <i class="bi bi-arrow-right"
                aria-hidden="true"></i></span>
    </a>
```

### 4.6 Zona de módulos y barra fija

Los tres módulos viven dentro de `#proyectos` (el destino del enlace "Proyectos" del navbar). La barra `.modbar` es el primer hijo de esa zona, y eso importa: `position: sticky` solo funciona **dentro de su contenedor**, así que la barra se queda pegada mientras se recorren los tres módulos y desaparece al llegar a "Ejecutar en tu equipo".

```html
<nav class="modbar" aria-label="Módulos del trimestre">
    <div class="wrap">
        <div class="modbar-links">
            <a class="modbar-link" href="#algoritmia" data-spy="algoritmia"><i class="bi bi-signpost-split"
                    aria-hidden="true"></i> Algoritmia</a>
            <a class="modbar-link" href="#poo" data-spy="poo"><i class="bi bi-boxes"
                    aria-hidden="true"></i> POO</a>
            <a class="modbar-link" href="#modulos" data-spy="modulos"><i class="bi bi-puzzle"
                    aria-hidden="true"></i> Módulos</a>
        </div>
        <button class="search-btn" id="openSearch" type="button" aria-label="Buscar ejercicio">
            <i class="bi bi-search" aria-hidden="true"></i><span>Buscar ejercicio</span><kbd>/</kbd>
        </button>
    </div>
</nav>
```

`data-spy="algoritmia"` enlaza cada botón con la sección que tiene ese `id`; `initSpy()` usa ese atributo para marcar el módulo activo.

### 4.7 Estructura de un módulo

Cada módulo repite el mismo esqueleto: cabecera, concepto clave, paneles de teoría, explorador.

```html
<section id="algoritmia" class="module module--algoritmia" aria-labelledby="algoritmia-title">
    <div class="wrap">
        <header class="module-head reveal">
            <div class="module-icon" aria-hidden="true"><i class="bi bi-signpost-split"></i></div>
            <div>
                <p class="module-meta"><span class="pill">Módulo 1 de 3</span><code>02-algoritmia/</code>
                </p>
                <h2 id="algoritmia-title">Algoritmia y lógica</h2>
                <p class="module-lead">Ejercicios de lógica de programación en Python: desde condicionales y
                    operadores básicos hasta el manejo de listas, tuplas y funciones matemáticas
                    integradas. Cada archivo tiene un menú interactivo para elegir el ejercicio.</p>
            </div>
        </header>
```

Los tres módulos se distinguen por tres clases (`module--algoritmia`, `module--poo`, `module--modulos`) que solo cambian el color de acento, y el segundo lleva además `module--alt` para alternar el fondo.

### 4.8 Pestañas de Bootstrap (los cinco elementos de la POO)

Las pestañas no usan JavaScript propio: son `nav-link` con `data-bs-toggle="pill"` apuntando a un `tab-pane`. Bootstrap se encarga del foco, de `aria-selected` y de la transición.

```html
<ul class="nav pillar-tabs" id="pillarTabs" role="tablist" aria-label="Elementos del paradigma">
    <li class="nav-item" role="presentation"><button class="nav-link active" id="pil-abs-tab"
            data-bs-toggle="pill" data-bs-target="#pil-abs" type="button" role="tab"
            aria-controls="pil-abs" aria-selected="true">Abstracción</button></li>
```

El mismo patrón se reutiliza en "Módulos" para la demostración **Ejecutar directamente / Importar** (`.seg-tabs`).

### 4.9 Puntos de montaje del explorador

El explorador **no está escrito en el HTML**: cada módulo deja un `<div>` vacío con el id del módulo, y `main.js` lo rellena.

```html
<div class="explorer" data-module="algoritmia">
    <noscript>El explorador de código necesita JavaScript.</noscript>
</div>
```

El `<noscript>` es el mensaje de respaldo si el navegador tiene JavaScript desactivado.

### 4.10 Modal del buscador

```html
<input id="searchInput" class="search-input" type="search" autocomplete="off"
    placeholder="Busca por nombre, archivo o concepto: tabla, clase, switch, import...">
```

El modal se crea con `modal-dialog-scrollable`: si hay muchos resultados, solo se desplaza la lista y no la página.

---

## 5. `style.css` por clases

### 5.1 Tokens: la base de los dos temas

El diseño entero depende de variables CSS. Hay un bloque con los valores que **no cambian** (colores de marca, medidas, tipografías y la paleta de la consola) y dos bloques de tema.

```css
:root {
    --py-blue: #3776ab;
    --py-blue-deep: #2b5b84;
    --py-blue-night: #1e415e;
    --py-sky: #4b8bbe;
    --py-yellow: #ffd43b;
    --py-yellow-deep: #e5b400;

    --nav-h: 64px;
    --sub-h: 54px;
    --wrap: 1180px;
    --radius: 10px;
    --radius-sm: 6px;

    --font-ui: "Fira Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --font-code: "Fira Code", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;

    /* Consola: siempre oscura, como la de python.org */
    --term-bg: #09131d;
    --term-bar: #0f1f2e;
    --term-text: #dfe9f3;
    --term-muted: #7f96ab;
/* ... */
```

**Colores de marca (fijos):**

| Variable | Valor | Uso |
|----------|-------|-----|
| `--py-blue` | `#3776ab` | Azul Python: botones, íconos, acentos. |
| `--py-blue-deep` | `#2b5b84` | Enlaces en tema claro y degradado del hero. |
| `--py-blue-night` | `#1e415e` | Fondo del navbar y del footer en tema claro. |
| `--py-sky` | `#4b8bbe` | Azul claro: módulo 3 y acentos en tema oscuro. |
| `--py-yellow` | `#ffd43b` | Amarillo Python: botón principal, foco, módulo 2. |
| `--py-yellow-deep` | `#e5b400` | Íconos de callouts en tema claro. |

**Tema claro:**

```css
:root,
[data-bs-theme="light"] {
    --bg: #ffffff;
    --bg-alt: #f1f5f9;
    --surface: #ffffff;
    --surface-2: #e9f0f6;
    --border: #d3dee9;
    --text: #1b2a39;
    --muted: #52657a;
    --link: #2b5b84;
    --on-accent: #1b2a39;
    --code-bg: #f5f8fb;
    --shadow: 0 1px 2px rgba(18, 40, 62, .06), 0 10px 28px -14px rgba(18, 40, 62, .22);

    --hero-a: #2b5b84;
    --hero-b: #3d83be;
    --hero-text: #ffffff;
    --hero-muted: rgba(255, 255, 255, .84);

    --tok-comment: #62768a;
    --tok-string: #16794a;
    --tok-number: #b3520a;
    --tok-keyword: #1b66a8;
    --tok-function: #7a3a9c;
/* ... */
```

**Tema oscuro** (solo cambian los valores, nunca los nombres, por eso ningún componente necesita una regla "oscura" propia):

```css
[data-bs-theme="dark"] {
    --bg: #0d1823;
    --bg-alt: #112131;
    --surface: #152738;
    --surface-2: #1a3047;
    --border: #274560;
    --text: #e6eef6;
    --muted: #9db3c8;
    --link: #8cc4f1;
    --on-accent: #1b2a39;
    --code-bg: #0b1621;
    --shadow: 0 1px 2px rgba(0, 0, 0, .35), 0 12px 30px -14px rgba(0, 0, 0, .6);

    --hero-a: #0b1621;
    --hero-b: #15324c;
    --hero-text: #ffffff;
/* ... */
```

| Variable | Claro | Oscuro | Uso |
|----------|-------|--------|-----|
| `--bg` | `#ffffff` | `#0d1823` | Fondo de la página. |
| `--bg-alt` | `#f1f5f9` | `#112131` | Secciones alternas (ruta, módulo 2, recursos). |
| `--surface` | `#ffffff` | `#152738` | Paneles y tarjetas. |
| `--surface-2` | `#e9f0f6` | `#1a3047` | Cabeceras de tabla, código en línea, barra de archivos. |
| `--border` | `#d3dee9` | `#274560` | Todos los bordes. |
| `--text` | `#1b2a39` | `#e6eef6` | Texto principal. |
| `--muted` | `#52657a` | `#9db3c8` | Texto secundario. |
| `--link` | `#2b5b84` | `#8cc4f1` | Enlaces. |
| `--code-bg` | `#f5f8fb` | `#0b1621` | Fondo de los bloques de código. |

Dos decisiones de diseño:

- **El amarillo solo se usa como relleno** (con texto oscuro) y nunca como color de texto en tema claro: sobre blanco no se lee bien.
- **La consola es siempre oscura** (`--term-*`), como la de python.org, sin importar el tema de la página.

### 5.2 Puente con Bootstrap

Dentro de los mismos bloques de tema se redefinen variables de Bootstrap para que sus componentes (modal, bordes, texto secundario) hereden la paleta propia:

```css
--bs-body-bg: var(--bg);
--bs-body-color: var(--text);
--bs-border-color: var(--border);
--bs-secondary-color: var(--muted);
```

### 5.3 Base y accesibilidad

```css
:focus-visible {
    outline: 3px solid var(--py-yellow);
    outline-offset: 2px;
    border-radius: 4px;
}
```

El anillo de foco amarillo (`:focus-visible`) solo aparece al navegar con teclado. El enlace "Saltar al contenido" combina la clase `visually-hidden-focusable` de Bootstrap con esta regla, para que sea invisible hasta recibir el foco:

```css
.skip-link:focus {
    position: fixed !important;
    left: 1rem;
    top: calc(var(--nav-h) + .5rem);
    z-index: 2000;
    background: var(--py-yellow);
    color: #1b2a39;
    padding: .6rem 1rem;
    border-radius: var(--radius-sm);
    font-weight: 600;
}
```

### 5.4 Navbar

| Clase | Qué hace |
|-------|----------|
| `.main-header` | `position: fixed` arriba del todo, altura `--nav-h` (64 px), `z-index: 1050`. |
| `.main-header.is-scrolled` | Añade sombra cuando se baja más de 8 px (la pone `initScrollUI`). |
| `.nav-logo-img` | Se muestra como silueta blanca con `filter: brightness(0) invert(1)`, para que se vea sobre el azul sin importar el color original del SVG. |
| `.navbar-nav .nav-link::after` | Subrayado amarillo que crece de izquierda a derecha con `transform: scaleX`. Solo desde 768 px. |
| `.dropdown-menu` | Se personaliza con las variables `--bs-dropdown-*` de Bootstrap en lugar de sobrescribir reglas. |

### 5.5 Interruptor de tema (`.theme-switch`)

Un botón con un sol, una luna y una perilla amarilla (`.theme-switch__knob`). La perilla se desplaza 28 px cuando el tema es oscuro:

```css
.theme-switch__knob {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--py-yellow);
    box-shadow: 0 2px 6px rgba(0, 0, 0, .35);
    transition: transform .3s cubic-bezier(.3, 1.4, .5, 1);
}
.theme-switch__sun { color: #1b2a39; }
.theme-switch__moon { color: rgba(255, 255, 255, .8); }
:root[data-bs-theme="dark"] .theme-switch__knob { transform: translateX(28px); }
:root[data-bs-theme="dark"] .theme-switch__sun { color: rgba(255, 255, 255, .8); }
:root[data-bs-theme="dark"] .theme-switch__moon { color: #1b2a39; }
```

Para que el cambio de tema se **anime** sin que toda la página tenga transiciones permanentes, `initTheme()` añade durante 450 ms la clase `theme-transition` al `<html>`:

```css
html.theme-transition *,
html.theme-transition *::before,
html.theme-transition *::after {
    transition: background-color .35s ease, color .35s ease, border-color .35s ease, fill .35s ease !important;
}
```

### 5.6 Hero

```css
.hero {
    position: relative;
    overflow: hidden;
    color: var(--hero-text);
    background: linear-gradient(135deg, var(--hero-a) 0%, var(--hero-b) 100%);
    padding: clamp(3rem, 8vw, 5.5rem) 0 clamp(3.5rem, 8vw, 6rem);
}
```

- El degradado usa `--hero-a` y `--hero-b`, que cambian con el tema.
- `.hero::before` dibuja una malla de puntos con `radial-gradient` y la desvanece hacia abajo con `mask-image`.
- `.hero::after` añade un resplandor amarillo en la esquina inferior derecha.
- `.hero-grid` pasa de una columna a dos (`1.05fr / 1fr`) desde 992 px.
- `.hero h1` usa `clamp(2.3rem, 5.6vw, 4rem)`: crece con la pantalla sin saltos entre breakpoints.

La consola (`.hero-console`) y su cursor parpadeante:

```css
.t-cursor {
    display: inline-block;
    width: .6em;
    height: 1.1em;
    vertical-align: -.2em;
    background: var(--py-yellow);
    animation: blink 1.05s steps(1) infinite;
}
@keyframes blink { 50% { opacity: 0; } }
```

`steps(1)` hace que el cursor aparezca y desaparezca de golpe (como un cursor de terminal) en lugar de desvanecerse.

### 5.7 Botones

| Clase | Aspecto | Dónde |
|-------|---------|-------|
| `.btn-py` | Relleno amarillo, texto oscuro, sube 2 px al pasar el mouse. | Hero. |
| `.btn-py-ghost` | Borde blanco translúcido sobre el azul. | Hero. |
| `.btn-run` | Amarillo compacto. | "Ejecutar" del explorador. |
| `.btn-outline-sm` | Borde gris, se tiñe de azul al pasar el mouse. | "Copiar" y "Probar". |
| `.copy-btn` | Botón transparente de los bloques estáticos. | `.codebox`. |

### 5.8 Paneles, callouts y tablas

| Clase | Qué es |
|-------|--------|
| `.panel` | Tarjeta con borde, radio de 10 px y sombra suave (`--shadow`). |
| `.grid-2` | Rejilla de una columna que pasa a dos desde 900 px. |
| `.callout` | Aviso con borde izquierdo amarillo de 5 px. Mezcla el amarillo con la superficie usando `color-mix(in srgb, ...)`, así se adapta solo al tema. |
| `.callout--info` | Variante azul (`--py-sky`). |
| `.table-scroll` | Envuelve cada tabla con `overflow-x: auto`: en móvil la tabla se desplaza dentro de su caja y la página nunca se desborda. |
| `.data-table` | Tabla con cabecera sombreada y filas separadas por línea. |
| `.chip-list` | Lista horizontal de `<code>` que hace salto de línea. |
| `.check-list` | Lista con ícono (`bi-check-circle`) alineado al texto. |

### 5.9 Bloques de código estáticos (`.codebox`)

Tienen una cabecera (`figcaption`) con título y botón de copiar. Una regla anterior ponía `padding: 0` a `pre` y a `pre code` en el mismo selector, lo que anulaba el margen interno del bloque; se separaron:

```css
.codebox pre,
.codebox pre code {
    background: transparent;
    font: 400 .9rem/1.7 var(--font-code);
    font-variant-ligatures: none;
    color: var(--text);
    tab-size: 4;
}
.codebox pre { margin: 0; padding: 1rem 1.15rem; overflow-x: auto; }
.codebox pre code { padding: 0; }
```

### 5.10 Ruta de aprendizaje

La línea que une los círculos es un único elemento (`.route-track`) cuyo ancho se calcula con las medidas de la rejilla: **dos veces la distancia entre columnas** (ancho de columna más hueco), empezando en el centro del primer círculo.

```css
.route { position: relative; display: grid; gap: 1.25rem; counter-reset: step; }
@media (min-width: 900px) {
    .route { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
    .route-track {
        position: absolute;
        top: 27px;
        left: 29px;
        width: calc(2 * ((100% - 3rem) / 3 + 1.5rem));
        height: 4px;
        border-radius: 4px;
        background: var(--border);
        overflow: hidden;
    }
    .route-track span {
        display: block;
        height: 100%;
        width: 100%;
        transform: scaleX(0);
        transform-origin: left;
        background: linear-gradient(90deg, var(--py-blue), var(--py-yellow));
        transition: transform 1.4s cubic-bezier(.4, 0, .2, 1) .2s;
    }
    .route.is-in .route-track span { transform: scaleX(1); }
}
@media (max-width: 899.98px) { .route-track { display: none; } }
```

| Parte | Cómo funciona |
|-------|---------------|
| `left: 29px` | Centro del primer círculo (58 px de ancho). |
| `width: calc(2 * ((100% - 3rem) / 3 + 1.5rem))` | Distancia entre el centro del círculo 1 y el del 3: `2 × (ancho de columna + hueco)`. |
| `transform: scaleX(0)` → `scaleX(1)` | La línea se "dibuja" cuando `.route` recibe la clase `.is-in`. |
| `@media (max-width: 899.98px)` | En móvil la ruta es vertical y la línea se oculta. |

### 5.11 Barra de módulos (`.modbar`)

```css
.modbar {
    position: sticky;
    top: var(--nav-h);
    z-index: 1020;
    height: var(--sub-h);
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
}
```

- `top: var(--nav-h)`: se pega justo debajo del navbar.
- `backdrop-filter: blur(10px)` y fondo semitransparente con `color-mix`: se ve el contenido difuminado debajo.
- `.modbar-link.is-active` marca el módulo actual con un subrayado amarillo.
- En ≤ 575 px los enlaces reducen su relleno, y en ≤ 420 px se ocultan sus íconos para que los tres quepan junto al botón de búsqueda.

### 5.12 Cabecera de módulo y acentos

Cada módulo define una sola variable (`--mod-accent`) y todo lo demás la usa:

```css
.module::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 6px;
    background: var(--mod-accent, var(--py-blue));
}
.module--algoritmia { --mod-accent: var(--py-blue); }
.module--poo { --mod-accent: var(--py-yellow); }
.module--modulos { --mod-accent: var(--py-sky); }
```

`.module::before` dibuja la franja de 6 px superior; `.module-icon` usa el mismo color de fondo. Para `module--poo` el ícono pasa a texto oscuro porque va sobre amarillo.

### 5.13 Componentes de POO

| Clase | Qué representa |
|-------|----------------|
| `.pillar-tabs` | Píldoras de las cinco pestañas; en móvil se desplazan en horizontal. |
| `.pillar-pane` | Dos columnas (texto e ilustración) desde 860 px. |
| `.tree`, `.tree-node`, `.tree-children` | Árbol de jerarquía (Animal, Figura plana). Una línea vertical con `::before` conecta padre e hijos. |
| `.remote`, `.remote-zone` | El ejemplo del control remoto: zona pública (botones) y zona privada (separada con borde discontinuo). |
| `.uml`, `.uml-name`, `.uml-section` | Caja de clase UML con nombre, atributos y métodos. |

### 5.14 Componentes de Módulos

| Clase | Qué representa |
|-------|----------------|
| `.import-map`, `.import-row` | Mapa "quién importa a quién": archivo origen, flecha con el nombre importado y archivo destino. En móvil las filas pasan a una columna y la flecha gira 90°. |
| `.seg-tabs` | Control segmentado (píldora) para alternar "Ejecutar directamente" e "Importar". |
| `.mini-term` | Terminal estática oscura para mostrar salidas de ejemplo. |

### 5.15 Explorador de archivos

Es una rejilla de una columna en móvil y de **250 px + resto** desde 992 px:

```css
.explorer {
    display: grid;
    grid-template-columns: 1fr;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: var(--shadow);
    overflow: hidden;
}
@media (min-width: 992px) { .explorer { grid-template-columns: 250px minmax(0, 1fr); } }
```

| Clase | Qué hace |
|-------|----------|
| `.exp-files` | Lista de archivos. En móvil es una fila con scroll horizontal; en escritorio, una columna lateral con borde derecho. |
| `.exp-file` | Un archivo. El seleccionado (`aria-selected="true"`) se marca con fondo de superficie y una barra amarilla a la izquierda. |
| `.exp-toolbar` | Nombre del archivo y botones Copiar / Ejecutar. |
| `.exp-summary` | Descripción del archivo (sale de `MODULES`). |
| `.exp-code` | Contenedor con `max-height: 440px` y desplazamiento propio; al cambiar de archivo anima su entrada (`codeIn`). |
| `.exp-ex`, `.ex-list`, `.ex-row` | Lista de ejercicios del archivo, con número, título, descripción y botón "Probar". |
| `.ex-row.is-flash` | Parpadeo amarillo de la fila elegida desde el buscador. |

El archivo seleccionado y los números de línea:

```css
.exp-file[aria-selected="true"] { background: var(--surface); box-shadow: 0 0 0 1px var(--border), inset 3px 0 0 var(--py-yellow); }
.exp-code .line-numbers-rows { border-right: 1px solid var(--border) !important; padding-top: 1rem; top: 0; }
.exp-code .line-numbers-rows > span::before { color: var(--muted) !important; opacity: .75; }
```

Los números de línea los crea el plugin de Prism con su propio CSS; las reglas anteriores solo cambian su color y su borde con las variables del tema (`!important` porque el CSS del plugin se carga antes y con selectores equivalentes).

### 5.16 Consola

| Clase | Qué hace |
|-------|----------|
| `.terminal`, `.term-bar` | Contenedor oscuro y barra con título, estado y botón Reiniciar. |
| `.term-status[data-status]` | Punto de color según el estado de Python: gris (sin cargar), amarillo parpadeante (cargando), verde (listo), rojo (error). |
| `.term-body` | Área de salida con `max-height: 420px` y scroll. |
| `.term-out` | `<pre>` con la salida; `white-space: pre-wrap` respeta saltos de línea y ajusta líneas largas. |
| `.term-inputline`, `.term-prompt-text`, `.term-input` | La línea donde el programa espera un dato: el texto del `input()` y un campo en línea. |
| `.term-error` | Traza de error con borde rojo. |
| `.term-note`, `.term-end`, `.term-hint` | Mensajes: sin salida, proceso terminado y ayuda. |
| `.spinner` | Rueda de carga mientras se descarga Python. |

```css
.term-input {
    flex: 1;
    min-width: 6ch;
    background: transparent;
    border: 0;
    border-bottom: 1px dashed var(--term-muted);
    outline: none;
    color: var(--py-yellow);
    caret-color: var(--py-yellow);
    font: inherit;
    padding: 0 .2rem;
}
.term-input:focus { border-bottom-color: var(--py-yellow); }
```

El campo no tiene caja: solo un subrayado discontinuo, para que parezca parte de la terminal. En móvil se fuerza `font-size: 16px` porque iOS hace zoom automático en campos con letra menor.

### 5.17 Resaltado de sintaxis

No se carga ningún tema de Prism. Se definen los colores de cada token con **variables**, así el código cambia de paleta junto con el tema:

```css
.token.comment, .token.prolog, .token.doctype { color: var(--tok-comment); font-style: italic; }
.token.string, .token.triple-quoted-string, .token.char { color: var(--tok-string); }
.token.number, .token.boolean, .token.constant { color: var(--tok-number); }
.token.keyword, .token.important { color: var(--tok-keyword); font-weight: 500; }
.token.function { color: var(--tok-function); }
.token.builtin, .token.property { color: var(--tok-builtin); }
.token.operator { color: var(--tok-operator); }
.token.decorator, .token.annotation { color: var(--tok-decorator); }
.token.class-name { color: var(--tok-class); }
.token.punctuation { color: var(--tok-punct); }
.token.interpolation, .token.string-interpolation { color: var(--tok-text, inherit); }
.token.interpolation .token.punctuation, .token.string-interpolation .token.punctuation { color: var(--tok-number); }
.token.function-variable { color: var(--tok-function); }
```

| Token de Prism | Variable | Ejemplo en Python |
|----------------|----------|-------------------|
| `.comment` | `--tok-comment` | `# comentario` |
| `.string` | `--tok-string` | `"texto"` |
| `.number` | `--tok-number` | `42` |
| `.keyword` | `--tok-keyword` | `def`, `class`, `if` |
| `.function` | `--tok-function` | `iniciar_sesion` |
| `.builtin` | `--tok-builtin` | `print`, `input` |
| `.decorator` | `--tok-decorator` | `@changecase` |
| `.class-name` | `--tok-class` | `Usuario` |

### 5.18 Apariciones y movimiento reducido

```css
.reveal { opacity: 0; transform: translateY(14px); transition: opacity .6s ease, transform .6s ease; }
.reveal.is-in { opacity: 1; transform: none; }
```

Los elementos `.reveal` nacen transparentes y desplazados 14 px; `initReveal()` les añade `.is-in` al entrar en pantalla. Quien tenga activado "reducir movimiento" en su sistema obtiene todo visible desde el inicio, sin animaciones:

```css
@media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
    .reveal { opacity: 1; transform: none; }
    .route-track span { transform: scaleX(1); }
}
```

### 5.19 Puntos de corte (responsividad)

| Ancho | Qué cambia |
|-------|------------|
| ≤ 420 px | Los enlaces de la barra de módulos pierden el ícono. |
| ≤ 479.98 px | Footer en una columna. |
| ≤ 575.98 px | Cabecera de módulo en columna; filas de ejercicio con el botón debajo; mapa de importaciones en columna; botón de búsqueda solo con ícono. |
| ≤ 767.98 px | Menú del navbar colapsado en panel; campo de la consola a 16 px; footer en dos columnas. |
| ≥ 768 px | Navbar horizontal con subrayado animado. |
| ≥ 860 px | Pilares de la POO en dos columnas. |
| ≥ 900 px | `.grid-2` en dos columnas; ruta horizontal con su línea. |
| ≥ 992 px | Hero en dos columnas; explorador con lista de archivos lateral. |

---

## 6. `main.js` por funciones

### 6.1 Estructura del archivo

| Bloque | Contenido |
|--------|-----------|
| 1 | `SOURCES`: el código Python de los 12 archivos. |
| 2 | Configuración (versión de Pyodide, clave del tema, carpetas). |
| 3 | `MODULES`: datos de módulos, archivos y ejercicios. |
| 4 | Utilidades: `$`, `$$`, `sleep`, `esc`, `norm`, `copyText`, `highlight`. |
| 5 | Interfaz: `initTheme`, `initScrollUI`, `initReveal`, `initSpy`, `initHero`, `initStaticCode`. |
| 6 | Python: `HARNESS` y el objeto `Py`. |
| 7 | `Explorer` (clase) e `initExplorers`. |
| 8 | `initSearch` y `init`. |

Todo está dentro de una función autoejecutable `(() => { ... })()` con `'use strict'`: ninguna variable se filtra al ámbito global.

### 6.2 Configuración

```javascript
const PYODIDE_VERSION = '0.26.4';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const THEME_KEY = 'adso-python-theme';
const FOLDERS = { algoritmia: '02-algoritmia', poo: '01-poo', modulos: '03-modulos' };
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

- `PYODIDE_BASE` fija la versión exacta de Pyodide, así un cambio futuro del CDN no rompe la página.
- `FOLDERS` traduce el id del módulo al nombre real de la carpeta (`poo` a `01-poo`). Es la razón por la que la página muestra el orden de estudio pero ejecuta con las rutas del repositorio.
- `REDUCE_MOTION` se calcula una vez y lo consultan las animaciones.

### 6.3 `SOURCES`: una sola copia del código

Cada clave es `modulo/archivo.py` y cada valor un `String.raw`. `String.raw` conserva las barras invertidas tal cual, algo imprescindible porque el Python contiene `"\n"`; con una plantilla normal, JavaScript convertiría ese `\n` en un salto de línea real y rompería los textos.

```javascript
const SOURCES = {
    'algoritmia/1_condicionales.py': String.raw`# Taller Python
// ...
```

La clave incluye el módulo porque **hay dos `modulo.py`** (en `01-poo` y en `03-modulos`): `poo/modulo.py` y `modulos/modulo.py` no chocan.

Como el mismo texto se muestra en el explorador y se escribe en el sistema de archivos virtual de Pyodide, lo que se lee es exactamente lo que se ejecuta.

### 6.4 `MODULES`: el modelo de datos

```javascript
algoritmia: {
    id: 'algoritmia',
    title: 'Algoritmia',
    folder: '02-algoritmia',
    files: [
        {
            name: '1_condicionales.py',
            summary: 'Ejercicios de condicionales y lógica básica, desde imprimir datos hasta corregir errores de indentación. Un menú pide el número del ejercicio.',
            footnote: 'El ejercicio 10 no está implementado en el archivo, por eso la numeración salta del 9 al 11.',
            exercises: [
                { n: '1', title: 'Imprimir días', desc: 'Muestra los días de la semana con sus fechas.', answers: ['1'] },
                { n: '2', title: 'Suma de dos números', desc: 'Solicita dos números y muestra su suma.', answers: ['2', '7.5', '2.5'] },
                { n: '3', title: 'Número mayor', desc: 'Compara dos números e indica cuál es mayor.', answers: ['3', '12', '8'] },
                { n: '4', title: 'Número menor', desc: 'Compara dos números e indica cuál es menor.', answers: ['4', '12', '8'] },
// ...
```

| Campo | Para qué sirve |
|-------|----------------|
| `id`, `title`, `folder` | Identidad del módulo y carpeta real. |
| `files[].name` | Nombre del archivo (debe coincidir con la clave de `SOURCES`). |
| `files[].summary` | Texto de `.exp-summary`. |
| `files[].exercises[]` | `{ n, title, desc, answers }`: número, título, descripción y **respuestas que recibirá `input()`**. |
| `files[].emptyHint` | Mensaje cuando el archivo no imprime nada (`usuario.py`, `modulo-tablas.py`). |
| `files[].related` | Botón para abrir el archivo que sí muestra el resultado. |
| `files[].footnote` | Nota al pie de la lista (por ejemplo, que falta el ejercicio 10). |

Para añadir un ejercicio basta con una línea nueva en `exercises`; el explorador y el buscador la toman sin más cambios.

### 6.5 Utilidades

#### Atajos de selección

```javascript
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
```

`$` y `$$` son atajos de `querySelector` y `querySelectorAll`. `$$` devuelve un **array** (no una `NodeList`), por eso admite `forEach` y `map` directamente.

#### `esc(text)`

Convierte `& < > " '` en entidades HTML. Es la defensa contra inyección: todo texto que llega al DOM mediante `innerHTML` (salida del programa, nombres de archivo, lo que el usuario escribe en `input()`) pasa por `esc` antes.

#### `norm(text)`

```javascript
const norm = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
```

Descompone las letras acentuadas (`NFD`), borra las marcas de acento y pasa a minúsculas. Con eso el buscador encuentra "modulo" aunque el título diga "Módulo".

#### `copyText(text)`

```javascript
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        area.remove();
        return ok;
    }
}
```

Primero intenta la API moderna `navigator.clipboard`. Si el navegador la bloquea (por ejemplo, abriendo el archivo con `file://`), usa un `<textarea>` temporal fuera de pantalla y `document.execCommand('copy')`. Devuelve `true` o `false` para que el botón muestre "Copiado" o "No se pudo copiar".

#### `highlight(codeEl, text)`

```javascript
function highlight(codeEl, text) {
    codeEl.textContent = text;
    if (window.Prism) window.Prism.highlightElement(codeEl);
}
```

Escribe el código con `textContent` (nunca con `innerHTML`, así no se interpreta como HTML) y pide a Prism que lo resalte. Prism está en modo manual (`Prism.manual = true` en el HTML) para que no resalte nada por su cuenta.

### 6.6 `initTheme()`

```javascript
function initTheme() {
    const root = document.documentElement;
    const toggle = $('#themeSwitch');
    if (!toggle) return;

    const sync = () => toggle.setAttribute('aria-checked', String(root.getAttribute('data-bs-theme') === 'dark'));
    sync();

    toggle.addEventListener('click', () => {
        const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        root.classList.add('theme-transition');
        root.setAttribute('data-bs-theme', next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* almacenamiento no disponible */ }
        sync();
        setTimeout(() => root.classList.remove('theme-transition'), 450);
    });
}
```

1. `sync()` copia el estado del `<html>` a `aria-checked` del botón.
2. Al hacer clic calcula el tema contrario y añade `theme-transition` al `<html>`, que activa las transiciones de color descritas en el CSS.
3. Cambia `data-bs-theme`: **es lo único que hace falta** para que cambien tokens, Bootstrap y resaltado de código a la vez.
4. Guarda la elección en `localStorage` (clave `adso-python-theme`) dentro de `try/catch`.
5. A los 450 ms retira `theme-transition`, para que las demás interacciones no hereden esas transiciones largas.

### 6.7 `initScrollUI()`

```javascript
function initScrollUI() {
    const header = $('.main-header');
    const bar = $('#readProgress');
    const toTop = $('#toTop');
    let ticking = false;

    const update = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        if (header) header.classList.toggle('is-scrolled', y > 8);
        if (toTop) toTop.classList.toggle('is-visible', y > 600);
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if (toTop) {
        toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCE_MOTION ? 'auto' : 'smooth' }));
    }
}
```

Una sola función atiende tres elementos:

| Elemento | Qué se calcula |
|----------|----------------|
| `#readProgress` | `scaleX(y / max)`: avance de lectura entre 0 y 1. |
| `.main-header` | Clase `is-scrolled` cuando `y > 8`. |
| `#toTop` | Clase `is-visible` cuando `y > 600`. |

Usa el patrón `ticking` con `requestAnimationFrame`: aunque el navegador dispare cientos de eventos `scroll` por segundo, el cálculo corre como máximo una vez por fotograma. El listener es `passive: true`, lo que le indica al navegador que nunca bloqueará el desplazamiento.

### 6.8 `initReveal()`

```javascript
function initReveal() {
    const items = $$('.reveal');
    if (REDUCE_MOTION || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-in'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
}
```

Un `IntersectionObserver` añade `.is-in` a cada `.reveal` cuando el 12 % es visible (`threshold: 0.12`) y deja de observarlo (`unobserve`): la animación ocurre una sola vez. Si el usuario prefiere menos movimiento, o el navegador no soporta el observador, todos los elementos se muestran de inmediato. La ruta de aprendizaje reutiliza este mecanismo: `.route.is-in` es lo que dispara el relleno de la línea.

### 6.9 `initSpy()`

```javascript
function initSpy() {
    const links = $$('[data-spy]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const byId = new Map(links.map((link) => [link.dataset.spy, link]));
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => link.classList.remove('is-active'));
            const active = byId.get(entry.target.id);
            if (active) active.classList.add('is-active');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) io.observe(section);
    });
}
```

Observa las tres secciones con `rootMargin: '-45% 0px -50% 0px'`, que reduce la zona de detección a una **franja de 5 % en el centro de la pantalla**. Así solo un módulo cruza la franja a la vez y el botón activo no parpadea entre dos secciones.

### 6.10 `initHero()`

```javascript
for (const line of script) {
    if (line.kind === 'in') {
        for (let i = 1; i <= line.text.length; i++) {
            el.innerHTML = [...done, lineHtml(line, line.text.slice(0, i))].join('\n') + cursor;
            await sleep(34);
        }
        await sleep(line.text ? 260 : 120);
    } else {
        await sleep(120);
    }
    done.push(lineHtml(line));
    el.innerHTML = done.join('\n') + cursor;
}
```

`script` es una lista de líneas `{ kind: 'in' | 'out', prompt, text }`. Las de tipo `in` se escriben letra a letra (34 ms por letra); las de tipo `out` aparecen enteras tras una pausa corta. En cada paso se vuelve a pintar el HTML completo con el cursor al final, lo que mantiene el código simple. Con `prefers-reduced-motion` se pinta todo de una vez.

### 6.11 `initStaticCode()`

Resalta los `<code class="language-...">` ya presentes en el HTML y conecta los botones "Copiar" de los `.codebox`. Tras copiar, cambia el ícono a `bi-clipboard-check` y el texto a "Copiado" durante 1,6 s.

### 6.12 `HARNESS`: el programa en Python que ejecuta los ejercicios

Es código **Python** guardado como texto en JavaScript. Pyodide lo ejecuta una vez al cargar y deja disponible la función `adso_run`.

```python
import sys, io, os, json, random, runpy, traceback, importlib, builtins

class _NeedInput(BaseException):
    pass

def _exit(code=None):
    raise SystemExit(code)

builtins.exit = _exit
builtins.quit = _exit

def adso_run(folder, entry, answers_json, seed):
    base = "/work/" + folder
    answers = [str(a) for a in json.loads(answers_json)]

    sys.path[:] = [p for p in sys.path if not str(p).startswith("/work/")]
    sys.path.insert(0, base)
    os.chdir(base)
    for name, mod in list(sys.modules.items()):
        path = getattr(mod, "__file__", None)
        if path and str(path).startswith("/work/"):
            del sys.modules[name]
    importlib.invalidate_caches()
    random.seed(int(seed))

    out = io.StringIO()
    state = {"pos": 0}

    def fake_input(prompt=""):
        out.write(str(prompt))
        if state["pos"] < len(answers):
            value = answers[state["pos"]]
            state["pos"] += 1
            out.write(value + "\n")
            return value
        raise _NeedInput()

    status, error = "done", ""
    previous = (sys.stdout, sys.stderr, builtins.input)
    sys.stdout = sys.stderr = out
    builtins.input = fake_input
    try:
        runpy.run_path(base + "/" + entry, run_name="__main__")
    except _NeedInput:
        status = "need_input"
    except SystemExit:
        pass
    except BaseException as exc:
        status = "error"
        tb = exc.__traceback__
        while tb is not None and not tb.tb_frame.f_code.co_filename.startswith("/work/"):
            tb = tb.tb_next
        error = "".join(traceback.format_exception(type(exc), exc, tb)).replace(base + "/", "")
    finally:
        sys.stdout, sys.stderr, builtins.input = previous

    text = out.getvalue()
    if len(text) > 100000:
        text = text[:100000] + "\n[... salida recortada ...]\n"
    return json.dumps({"status": status, "output": text, "error": error})
```

Cómo funciona, paso a paso:

| Paso | Código | Para qué |
|------|--------|----------|
| 1 | `class _NeedInput(BaseException)` | Señal propia para decir "el programa pidió un dato que aún no existe". Hereda de `BaseException` y no de `Exception` para que un `try/except Exception` del ejercicio no la atrape. |
| 2 | `builtins.exit = builtins.quit = _exit` | `exit()` lanza `SystemExit`, que se trata como fin normal (lo usa `modulo.py` de POO). |
| 3 | `sys.path.insert(0, base)` y `os.chdir(base)` | La carpeta del módulo pasa a ser el directorio de trabajo, de modo que `from usuario import Usuario` o `import calculadora` funcionen. |
| 4 | Borrado de `sys.modules` con ruta `/work/...` | Obliga a que cada importación **se ejecute de nuevo**. Sin esto, `import calculadora` mostraría su menú solo la primera vez. |
| 5 | `random.seed(int(seed))` | Con la misma semilla el programa produce los mismos números aleatorios en cada repetición (ver el flujo de ejecución). |
| 6 | `fake_input(prompt)` | Reemplaza a `input()`: escribe el prompt, devuelve la respuesta siguiente y la **repite en la salida** como haría una terminal; si no quedan respuestas lanza `_NeedInput`. |
| 7 | `sys.stdout = sys.stderr = out` | Captura todo lo que imprime el programa en un `StringIO`. |
| 8 | `runpy.run_path(..., run_name="__main__")` | Ejecuta el archivo como si fuera `python archivo.py`, con lo que `if __name__ == "__main__"` se cumple. |
| 9 | `except ...` | `_NeedInput` da estado `need_input`; `SystemExit` es normal; cualquier otra excepción es `error`. |
| 10 | Filtro del `traceback` | Quita los marcos internos de `runpy` y recorta la ruta virtual, de modo que el error se ve como en una terminal real. |
| 11 | `finally` | Siempre restaura `stdout`, `stderr` e `input`. |
| 12 | `json.dumps({status, output, error})` | Devuelve un texto JSON simple de leer desde JavaScript. Limita la salida a 100 000 caracteres. |

### 6.13 Objeto `Py`: carga y ejecución

`Py` mantiene el estado global de Python (un único intérprete compartido por los tres exploradores).

#### `Py.setStatus(status)`

Guarda el estado (`idle`, `loading`, `ready`, `error`) y actualiza **todas** las etiquetas `.term-status` de la página, para que los tres explorador muestren el mismo estado.

#### `Py.loadScript(src)`

Inserta `pyodide.js` con una `<script>` creada dinámicamente y devuelve una promesa. Si la red falla, el mensaje de error es legible.

#### `Py.load()`

```javascript
load() {
    if (this.promise) return this.promise;
    this.setStatus('loading');
    this.promise = (async () => {
        if (typeof window.loadPyodide === 'undefined') {
            await this.loadScript(PYODIDE_BASE + 'pyodide.js');
        }
        const pyodide = await window.loadPyodide({ indexURL: PYODIDE_BASE });

        Object.entries(SOURCES).forEach(([key, code]) => {
            const [moduleId, fileName] = key.split('/');
            const dir = '/work/' + FOLDERS[moduleId];
            pyodide.FS.mkdirTree(dir);
            pyodide.FS.writeFile(`${dir}/${fileName}`, code);
        });

        pyodide.runPython(HARNESS);
        this.runFn = pyodide.globals.get('adso_run');
        this.setStatus('ready');
        return pyodide;
    })().catch((err) => {
        this.promise = null;
        this.setStatus('error');
        throw err;
    });
    return this.promise;
},
```

| Paso | Qué hace |
|------|----------|
| `if (this.promise) return this.promise` | **Carga única**: si ya se está cargando (o cargó), todos reciben la misma promesa y no se descarga dos veces. |
| `loadPyodide({ indexURL })` | Descarga el intérprete (aprox. 10 MB, solo la primera vez). |
| `FS.mkdirTree` y `FS.writeFile` | Crea `/work/01-poo`, `/work/02-algoritmia` y `/work/03-modulos` en el sistema de archivos virtual y escribe cada `.py`. |
| `runPython(HARNESS)` | Define `adso_run` en Python. |
| `globals.get('adso_run')` | Guarda una referencia a esa función para llamarla desde JavaScript. |
| `.catch(...)` | Si algo falla, borra la promesa (permite **reintentar**) y marca el estado `error`. |

#### `Py.run(moduleId, fileName, answers, seed)`

```javascript
async run(moduleId, fileName, answers, seed) {
    await this.load();
    const raw = this.runFn(FOLDERS[moduleId], fileName, JSON.stringify(answers), seed);
    return JSON.parse(raw);
}
```

Espera la carga, llama a `adso_run` pasando las respuestas como JSON y devuelve el resultado ya convertido a objeto.

### 6.14 Clase `Explorer`

Cada `<div class="explorer">` del HTML crea una instancia. La clase tiene una responsabilidad por método:

| Método | Responsabilidad |
|--------|-----------------|
| `constructor` | Guarda el módulo, reinicia la consola, dibuja, conecta eventos y selecciona el primer archivo. |
| `build()` | Escribe el HTML del explorador. |
| `bind()` | Un solo manejador de clics y otro de teclado para todo el componente (**delegación de eventos**). |
| `selectFile(i)` | Cambia de archivo: actualiza pestañas, resumen, código, ejercicios y consola. |
| `openFile(name, opts)` | Abre un archivo por nombre (lo usan el buscador y los botones "Abrir ..."). |
| `renderExercises()` | Dibuja la lista de ejercicios. |
| `copy(btn)` | Copia el código del archivo actual. |
| `start(answers)` | Inicia una ejecución nueva con una semilla nueva. |
| `submit(value)` | Añade una respuesta escrita en la consola y repite la ejecución. |
| `reset()` | Vuelve la consola al estado inicial. |
| `execute()` | Ejecuta, guarda el resultado y vuelve a dibujar. |
| `renderLoading()` / `renderTerm()` | Dibujan los estados de la consola. |

#### `constructor` y estado de la consola

```javascript
constructor(root, mod) {
    this.root = root;
    this.mod = mod;
    this.index = 0;
    this.busy = false;
    this.resetTerm();
    this.build();
    this.bind();
    this.selectFile(0);
}
resetTerm() {
    this.term = { answers: [], seed: 0, status: 'idle', output: '', error: '', started: false, failure: '' };
}
```

El estado de la consola (`term`) es un objeto simple: `answers` (respuestas dadas), `seed`, `status`, `output`, `error`, `started` y `failure`. Todo el dibujo sale de ese objeto.

#### `bind()`: delegación de eventos

```javascript
bind() {
    this.root.addEventListener('click', (event) => {
        const tab = event.target.closest('.exp-file');
        if (tab) return this.selectFile(Number(tab.dataset.i), true);

        const act = event.target.closest('[data-act]');
        if (act) {
            if (act.dataset.act === 'run') this.start([]);
            if (act.dataset.act === 'reset') this.reset();
            if (act.dataset.act === 'copy') this.copy(act);
            return;
        }

        const tryBtn = event.target.closest('[data-ex]');
        if (tryBtn) return this.start(this.file.exercises[Number(tryBtn.dataset.ex)].answers);

        const open = event.target.closest('[data-open]');
        if (open) this.openFile(open.dataset.open, { scroll: false });
    });

    this.root.addEventListener('keydown', (event) => {
        if (event.target.classList.contains('term-input') && event.key === 'Enter') {
            event.preventDefault();
            this.submit(event.target.value);
            return;
        }
        const tab = event.target.closest('.exp-file');
        if (tab && ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
            event.preventDefault();
            const step = (event.key === 'ArrowDown' || event.key === 'ArrowRight') ? 1 : -1;
            const total = this.mod.files.length;
            this.selectFile((this.index + step + total) % total, true);
        }
    });
}
```

En lugar de registrar un `addEventListener` por cada botón (que se perdería cada vez que se redibuja la lista), hay **un solo listener en la raíz** que mira con `closest()` qué se pulsó (`.exp-file`, `[data-act]`, `[data-ex]`, `[data-open]`). El teclado cumple el patrón de pestañas: con las flechas se recorre la lista de archivos, y Enter dentro del campo de la consola envía la respuesta.

#### `selectFile(i)`

```javascript
selectFile(i, focusTab = false) {
    this.index = i;
    this.resetTerm();
    const file = this.file;

    $$('.exp-file', this.root).forEach((btn) => {
        const active = Number(btn.dataset.i) === i;
        btn.setAttribute('aria-selected', String(active));
        btn.tabIndex = active ? 0 : -1;
        if (active && focusTab) btn.focus();
    });
    $('[data-role="filename"]', this.root).textContent = file.name;
    $('[data-role="summary"]', this.root).textContent = file.summary;
    $('[data-role="termtitle"]', this.root).textContent = `${this.mod.folder}/${file.name}`;
    $('.exp-main', this.root).setAttribute('aria-labelledby', `${this.mod.id}-tab-${i}`);

    const codeBox = $('[data-role="code"]', this.root);
    codeBox.innerHTML = '<pre class="language-python line-numbers"><code class="language-python"></code></pre>';
    codeBox.scrollTop = 0;
    highlight($('code', codeBox), SOURCES[this.key]);

    this.renderExercises();
    this.renderTerm();
}
```

- `resetTerm()` borra la consola: la salida de un archivo nunca se queda al cambiar a otro.
- Actualiza `aria-selected` y `tabIndex` (solo la pestaña activa es alcanzable con Tab; el resto con flechas).
- **Reconstruye** el `<pre class="language-python line-numbers">` en cada cambio. Es deliberado: el plugin de números de línea añade sus filas una sola vez; si se reutilizara el mismo `<pre>`, los números del archivo anterior quedarían duplicados.

#### `start()`, `submit()` y `execute()`

```javascript
start(answers) {
    this.term.answers = answers.slice();
    this.term.seed = Math.floor(Math.random() * 1e9);
    return this.execute();
}
async execute() {
    if (this.busy) return;
    this.busy = true;
    this.setRunDisabled(true);
    const wasLoaded = Py.status === 'ready';
    if (!wasLoaded) this.renderLoading();
    try {
        const result = await Py.run(this.mod.id, this.file.name, this.term.answers, this.term.seed);
        Object.assign(this.term, result, { started: true, failure: '' });
    } catch (err) {
        this.term.failure = (err && err.message) ? err.message : String(err);
        this.term.started = true;
    } finally {
        this.busy = false;
        this.setRunDisabled(false);
    }
    this.renderTerm();
}
```

- `start` copia las respuestas (`slice`) para no modificar los datos de `MODULES`, y genera una semilla aleatoria nueva.
- `submit` solo **agrega** una respuesta y llama a `execute`.
- `execute` bloquea con `busy` (evita dos ejecuciones simultáneas), deshabilita los botones, muestra el cargador si Python aún no está listo, ejecuta y, pase lo que pase (`finally`), libera el bloqueo y redibuja.
- Un fallo de red se guarda en `term.failure` y se muestra como error legible; no rompe la página.

#### `renderTerm()`

```javascript
renderTerm() {
    const body = $('[data-role="term"]', this.root);
    const t = this.term;
    const file = this.file;

    if (!t.started) {
        body.innerHTML = `
            <div class="term-empty"><i class="bi bi-terminal" aria-hidden="true"></i>
            <p>Pulsa <strong>Ejecutar</strong> o elige un ejercicio de la lista para ver la salida aquí. Si el programa pide datos, podrás escribirlos en esta misma consola.</p></div>`;
        return;
    }

    if (t.failure) {
        body.innerHTML = `<pre class="term-error">${esc(t.failure)}</pre>
            <p class="term-hint">Pulsa Ejecutar para intentarlo de nuevo.</p>`;
        return;
    }

    let text = t.output;
    let prompt = '';
    if (t.status === 'need_input') {
        const cut = text.lastIndexOf('\n') + 1;
        prompt = text.slice(cut);
        text = text.slice(0, cut);
    }

    let html = `<pre class="term-out">${esc(text)}`;
    if (t.status === 'need_input') {
        html += `<label class="term-inputline"><span class="term-prompt-text">${esc(prompt)}</span>`
            + '<input class="term-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta para input()"></label>';
    }
    html += '</pre>';

    if (t.status === 'need_input') {
        html += '<p class="term-hint">El programa espera un dato. Escríbelo y pulsa Enter.</p>';
    }
    if (t.status === 'done') {
        if (!t.output.trim()) {
            html += `<div class="term-note"><i class="bi bi-info-circle" aria-hidden="true"></i><p>${esc(file.emptyHint || 'El programa terminó sin imprimir nada.')}`
                + (file.related ? ` <button type="button" data-open="${esc(file.related.file)}">${esc(file.related.label)}</button>` : '')
                + '</p></div>';
        }
        html += '<div class="term-end term-end--ok"><i class="bi bi-check-circle" aria-hidden="true"></i>Proceso terminado</div>';
    }
    if (t.status === 'error') {
        html += `<pre class="term-error">${esc(t.error)}</pre>`;
    }
    body.innerHTML = html;

    const input = $('.term-input', body);
    if (input) input.focus({ preventScroll: true });
    body.scrollTop = body.scrollHeight;
}
```

Decide qué mostrar según `term.status`:

| Estado | Qué se dibuja |
|--------|---------------|
| sin ejecutar (`!started`) | Mensaje de bienvenida con instrucciones. |
| `failure` | Error de carga y sugerencia de reintentar. |
| `need_input` | La salida hasta el último salto de línea, y **la línea del prompt con un campo** `<input>` en línea. El texto que quedó sin salto de línea es justamente el prompt del `input()`. |
| `done` | Salida, nota si no imprimió nada (con el botón del archivo relacionado) y "Proceso terminado". |
| `error` | Salida hasta el error y la traza en rojo. |

Al final enfoca el campo (con `preventScroll`, para que la página no salte) y baja el scroll de la consola al final.

### 6.15 `initExplorers()`

Recorre los `.explorer`, busca su módulo en `MODULES` según `data-module` y guarda la instancia en `explorers[mod.id]`. Esa tabla es la que usa el buscador para abrir un archivo concreto.

### 6.16 `initSearch()`

Construye un índice plano con **todos** los archivos y ejercicios; cada entrada lleva un campo `haystack` con el texto normalizado donde se busca.

```javascript
const render = () => {
    const terms = norm(input.value).split(/\s+/).filter(Boolean);
    results = index.filter((item) => terms.every((term) => item.haystack.includes(term))).slice(0, 40);
    active = 0;
    if (!results.length) {
        list.innerHTML = '<li class="search-empty">No hay ejercicios con esas palabras. Prueba con otro concepto, por ejemplo tabla, clase o import.</li>';
        return;
    }
    list.innerHTML = results.map((item, i) => `
        <li role="presentation"><button class="search-item${i === 0 ? ' is-active' : ''}" type="button" role="option" data-r="${i}">
            <span class="ex-num">${esc(item.num)}</span>
            <span><strong>${esc(item.title)}</strong><small>${esc(item.sub)}</small></span>
            <span class="search-tag">${esc(item.mod.title)} / ${esc(item.mod.files[item.fileIdx].name)}</span>
        </button></li>`).join('');
};
```

| Detalle | Cómo se resuelve |
|---------|------------------|
| Varias palabras | Se separan en términos y **todos** deben aparecer (`every`), en cualquier orden. |
| Acentos y mayúsculas | `norm()` en el índice y en lo que escribe el usuario. |
| Límite | `slice(0, 40)` evita una lista enorme con búsquedas vagas. |
| Teclado | Flechas para moverse, Enter para elegir. |
| Atajos | `/` o Ctrl/Cmd + K abren el modal (se ignora `/` si se está escribiendo en un campo). |
| Al elegir | Cierra el modal y, cuando termina de cerrarse (`hidden.bs.modal`), abre el archivo y hace parpadear la fila del ejercicio. |

---

## 7. Flujo de ejecución de un ejercicio

### 7.1 Por qué la consola repite el programa

Un `input()` de Python es **síncrono**: el programa se detiene hasta recibir el dato. En el navegador, para esperar un dato sin congelar la página hay dos caminos: usar un Web Worker con memoria compartida (exige las cabeceras `COOP/COEP`, que **GitHub Pages no permite configurar**) o usar `prompt()` (ventanas emergentes poco agradables). La solución elegida es otra:

> Ejecutar el programa **desde cero** cada vez, entregándole todas las respuestas dadas hasta ahora. Si pide una más de las que existen, se detiene en ese punto, la consola muestra el campo para escribirla y, al enviarla, se repite la ejecución con la respuesta nueva.

Es correcta porque los ejercicios no tienen efectos externos (no escriben archivos ni usan la red) y porque la semilla de `random` es fija durante una sesión, de modo que el programa se comporta igual en cada repetición.

### 7.2 Ejemplo real: `1_condicionales.py`, ejercicio 3 (número mayor)

| Ejecución | Respuestas entregadas | Qué ocurre | Estado |
|-----------|-----------------------|------------|--------|
| 1 | *(ninguna)* | Imprime el prompt "Ingrese un numero ... (1-12):" y se detiene. | `need_input` |
| 2 | `3` | Repite, recibe el 3, entra al ejercicio 3 y se detiene en "Ingresa el primer número:". | `need_input` |
| 3 | `3`, `12` | Recibe el 12 y se detiene en "Ingresa el segundo número:". | `need_input` |
| 4 | `3`, `12`, `8` | Termina e imprime "El numero 12.0 es mayor que el numero 8.0". | `done` |

### 7.3 Diagrama

```text
Usuario pulsa "Ejecutar" / "Probar"
        │
        ▼
Explorer.start(answers) ──► Explorer.execute()
        │                          │
        │                 ¿Python cargado?
        │                  no ──► Py.load()  (descarga Pyodide, escribe /work/*, define adso_run)
        │                          │
        ▼                          ▼
Py.run(modulo, archivo, answers, seed)
        │
        ▼
adso_run (Python)  ──►  runpy.run_path(archivo)  ──►  fake_input() consume answers
        │                                                   │
        │                                  sin respuestas ──► _NeedInput
        ▼
JSON { status, output, error }
        │
        ▼
Explorer.renderTerm()
   ├─ need_input ──► campo en línea ──► Enter ──► Explorer.submit(valor) ──► vuelve a execute()
   ├─ done       ──► salida + "Proceso terminado"
   └─ error      ──► salida + traza en rojo
```

---

## 8. Privacidad: saneamiento del código mostrado

El código que muestra y ejecuta la página es una **copia** de los `.py`, sin datos personales. Los archivos originales de las carpetas no se tocan.

| Archivo | Qué se quitó o reemplazó |
|---------|--------------------------|
| Todos los `.py` con encabezado | Líneas de nombre, programa, fecha de elaboración e identificación. |
| `1_condicionales.py`, `3_listas.py`, `ejercicios_y_datos.py` | Número de ficha en comentarios y textos: reemplazado por `1234567`. |
| `3_listas.py` | Nombre y apellidos en las variables de ejemplo: reemplazados por `Ana`, `Pérez`, `Gómez`. |
| `poo-1.py` | Usuario y clave de ejemplo: ahora `ana_dev` y `clave_demo`. El texto del decorador usa `Hello Python`. Se eliminaron los comentarios personales finales. |
| `poo-2.py` | Datos de la `Persona` de ejemplo: `Ana`, `Pérez`, ficha y teléfono ficticios. Se eliminaron las notas personales finales. |
| `modulo.py` (POO) | Nombre, apellido, usuario y correo: ahora `Ana`, `Pérez`, `ana_dev`, `ana@ejemplo.com`. La clave de ejemplo (`4321`) se conserva porque las pruebas rápidas la usan. |
| `calculadora.py` | Comentario con el nombre completo. |

Verificación: una búsqueda del nombre, apellidos y número de ficha dentro del `main.js` final no devuelve coincidencias.

> Si modificas un `.py` original y quieres verlo en la página, debes actualizar también su copia dentro de `SOURCES` en `main.js`.

---

## 9. Accesibilidad

| Medida | Dónde |
|--------|-------|
| Enlace "Saltar al contenido" | Primer elemento del `<body>`; visible solo con foco de teclado. |
| Anillo de foco amarillo | `:focus-visible` global. |
| Roles y estados | `role="switch"` + `aria-checked` en el tema; `role="tablist"`, `role="tab"`, `aria-selected` y `tabindex` rotativo en el explorador; `aria-live="polite"` en la consola. |
| Navegación con teclado | Flechas entre archivos, Enter en la consola, `/` y Ctrl/Cmd + K para buscar, Esc para cerrar el modal. |
| Contenido decorativo oculto | Íconos con `aria-hidden="true"`; la consola animada del hero tiene una descripción en `aria-label`. |
| Movimiento reducido | `prefers-reduced-motion` desactiva animaciones, apariciones y la escritura del hero. |
| Tablas | `scope="col"` y `scope="row"` en las celdas de cabecera. |
| Enlaces externos | `target="_blank"` siempre con `rel="noopener noreferrer"`. |

---

## 10. Problemáticas encontradas

### 10.1 En la implementación

| # | Problema | Causa | Solución |
|---|----------|-------|----------|
| 1 | `input()` no puede esperar en el navegador sin congelar la página. | GitHub Pages no permite las cabeceras `COOP/COEP` necesarias para memoria compartida. | Reproducción de la ejecución con las respuestas acumuladas (sección *Flujo de ejecución*). |
| 2 | Los ejercicios importan otros archivos (`usuario`, `calculadora`, `ejercicios_y_datos`). | Pyodide no tiene tus carpetas. | Sistema de archivos virtual `/work/<carpeta>` con todos los `.py` y `sys.path` apuntando a la carpeta del módulo. |
| 3 | Existen **dos** archivos `modulo.py` (POO y Módulos). | Mismo nombre en carpetas distintas; el segundo llegó como `modulo_1.py`. | Claves `poo/modulo.py` y `modulos/modulo.py` en `SOURCES`, y una carpeta virtual por módulo. |
| 4 | `import calculadora` debe mostrar su menú **cada vez**, pero Python solo ejecuta un módulo la primera vez que se importa. | Caché de `sys.modules`. | El harness elimina de `sys.modules` todo módulo cargado desde `/work/` antes de cada ejecución. |
| 5 | `modulo.py` (POO) llama a `exit()` y debe terminar sin mostrarse como error. | `exit` lo añade el módulo `site`; no se quiso depender de que exista en el entorno. | Se define `_exit`, que lanza `SystemExit`, y el harness lo trata como fin normal. |
| 6 | `random` daba un número distinto en cada repetición. | Cada repetición vuelve a ejecutar todo. | `random.seed()` con una semilla fija por sesión. |
| 7 | El Python contiene `"\n"`, y una plantilla normal de JS lo rompe. | JavaScript interpreta las secuencias de escape. | `String.raw` y una verificación en la compilación de que el código no contiene comillas invertidas ni `${`. |
| 8 | Los números de línea se duplicaban al cambiar de archivo. | El plugin de Prism los añade una sola vez por `<pre>`. | Se recrea el `<pre>` completo en cada `selectFile()`. |
| 9 | Parpadeo del tema al cargar. | El tema se aplicaba cuando ya se había pintado la página. | Script en el `<head>` que fija `data-bs-theme` antes del primer pintado. |
| 10 | El logo del navbar podría no verse sobre el azul. | No se conocía el color del SVG. | `filter: brightness(0) invert(1)` lo convierte en silueta blanca. |
| 11 | El navbar de `trimestre-1` apunta a rutas desde la raíz. | La página está dos niveles más abajo. | Rutas con `../../` y enlaces de sección a la propia página. |
| 12 | Código con tabuladores en `1_condicionales.py`. | Mezcla de tabs y espacios en comentarios. | `tab-size: 4` en los bloques de código. |

### 10.2 Detectados en las capturas de pantalla

| # | Problema | Causa | Solución |
|---|----------|-------|----------|
| 13 | La línea de la ruta empezaba entre el círculo 1 y el 2. | Se calculó con `left: 1/6` y `right: 1/6`, que centra la línea en el contenedor, pero los círculos están alineados a la izquierda de cada columna. | Ancho calculado con `calc(2 * ((100% - 3rem) / 3 + 1.5rem))` desde el centro del primer círculo. |
| 14 | Los bloques de código estáticos no tenían margen interno. | `.codebox pre, .codebox pre code { padding: 0 }` en un solo selector anulaba el `padding` de `pre`. | Selectores separados: `pre` con relleno y `pre code` sin él. |
| 15 | "Saltar al contenido" aparecía fuera de lugar en capturas. | Posición fija con `top` negativo. | Clase `visually-hidden-focusable` de Bootstrap y regla `:focus`. |
| 16 | En 390 px, "Módulos" quedaba cortado por el botón de búsqueda. | Relleno excesivo en los enlaces de la barra. | Menos relleno en ≤ 575 px y sin íconos en ≤ 420 px. |

### 10.3 En los ejercicios de Python

La página **muestra el código tal como está** y no corrige nada. Estos comportamientos se ven al ejecutar:

| Archivo | Ejercicio | Qué ocurre | Causa |
|---------|-----------|------------|-------|
| `1_condicionales.py` | 5 | 25 °C da `800` Fahrenheit. | La fórmula multiplica por 32 (`Celsius * 32`); la correcta es `Celsius * 9 / 5 + 32` (77). |
| `1_condicionales.py` | 7 | `TypeError`. | Suma un `str` con una `list` (`"..." + Letras_Nombre_Proyecto`). |
| `1_condicionales.py` | menú | Dice "(1-12)", pero existen 1 a 9 y 11. | El 10 no está implementado (el README ya lo indica) y no hay 12. |
| `3_listas.py` | 5 | `NameError: name 'm' is not defined`. | El f-string usa `{m}`, que nunca se define; además `a` se reasigna. |
| `3_listas.py` | menú | Dice "(1-10)", pero hay 6 ejercicios. | Texto del menú desactualizado. |
| `poo-1.py` | 9 | Aparece en el menú, pero responde "Este ejercicio no existe". | No hay rama `elif seleccion_temario == 9`. La clase `Usuario` de ese archivo además tiene `publicar_comentarios(post_id, comentario)` sin `self`. |
| `poo-2.py` | 1 | Imprime `<... object at 0x...>` y luego `None`. | `print(estudiante1)` sin `__str__`, y `print(estudiante1.resultados())` imprime el retorno `None` del método. |
| `poo-2.py` | 1 | La división dice "El resultado de la suma es". | Texto copiado del método anterior. |
| `poo-2.py` | 2 a 6 | Casi no imprimen nada. | Las clases solo se declaran (nunca se instancian) y varios métodos son marcadores (`print("a")`, `print("Aumento Salario")`). |
| `poo-2.py` | 4 | Fallaría al instanciar `Circulo`. | `self.radio` sin asignación (`self.radio = radio`). |
| `calculadora.py` | menú | Funciona, pero por casualidad. | `1\|2\|3\|4` se evalúa como `7`, así que `!= 7` casi siempre es verdadero. Tampoco controla la división entre cero. |
| `modulo-datos.py` | todos | La "nota promedio" es una suma. | `promedio = nota1 + nota2` (debería dividirse entre 2; el README ya lo señala). |
| `modulo-tablas.py` | todos | No imprime nada. | Solo importa `multiplicar`, nunca la llama (el README sugiere lo contrario). |

### 10.4 De proceso y archivos

| # | Problema | Qué se hizo |
|---|----------|-------------|
| 17 | Los README llegaron con nombres aleatorios (`README_1.md`, `README_7ac13f.md`, `README_5cb52d.md`, `README_11f0cd.md`). | Se identificó cada uno por su contenido. |
| 18 | Los CDN no son accesibles desde el entorno de pruebas. | Se instalaron las mismas versiones de las librerías desde npm y se redirigieron las peticiones del navegador de pruebas a esas copias. |
| 19 | El SVG del logo no existe en el entorno de pruebas. | Las pruebas muestran un 404 solo para esa imagen; en el repositorio real la ruta `../../trimestre-4/...` debe resolver. |

---

## 11. Pruebas realizadas

Se probó con un navegador real (Chromium sin interfaz) controlado por script, con copias locales de las librerías en las versiones exactas del CDN.

| Prueba | Resultado |
|--------|-----------|
| Errores de consola al cargar | Ninguno, salvo el 404 del logo (ver problema 19). |
| Escritura animada del hero | Completa (`7 x 3 = 21`). |
| Ejecución de **los 12 archivos** con sus ejercicios de ejemplo | Todos se ejecutan; los errores de Python que aparecen son los de la tabla de ejercicios. |
| `input()` interactivo (`1_condicionales.py`, ejercicio 3, tres respuestas) | Resultado correcto. |
| Menú con bucle (`poo-2.py`: opción 4, luego 0) | Termina con "Saliendo del programa...". |
| `exit()` (`modulo.py` de POO, clave incorrecta) | Fin normal sin error. |
| Importación con efectos (`modulos/modulo.py`) | Muestra el menú de la calculadora. |
| Cambio de tema | `light` a `dark`, guardado en `localStorage`, `aria-checked="true"`. |
| Buscador (`/`, "tabla") | 3 resultados; Enter abre `2_operadores.py`. |
| Capturas en 1366×900 y 390×844, claro y oscuro | Revisadas; se corrigieron los problemas 13 a 16. |

**No verificado:** el despliegue real en `github.io`, el comportamiento en Safari y Firefox, el uso con lector de pantalla, las fuentes Fira (no estaban disponibles en el entorno de pruebas) y el aspecto del logo real.

---

## 12. Limitaciones conocidas y pendientes

| Tema | Detalle |
|------|---------|
| Primera ejecución | Descarga aprox. 10 MB de Pyodide. Después queda en la caché del navegador. |
| Sin conexión | Sin red no se puede cargar Pyodide; el código se sigue viendo, pero no se ejecuta. |
| Bucles sin fin | Un programa sin `input()` que nunca termine congelaría la pestaña (ninguno de los 12 archivos lo hace). |
| Copia del código | Los `.py` originales y su copia en `SOURCES` deben mantenerse sincronizados a mano. |
| `color-mix()` | Se usa en callouts y en la barra de módulos; requiere un navegador moderno (2023 en adelante). Sin él, esos fondos quedan sin tinte. |
| Ejercicios con errores | Pendiente decidir si se corrigen en los `.py` originales y en `SOURCES`. |

---

## 13. Cómo extender la página

### 13.1 Agregar un ejercicio a un archivo

En `MODULES`, añade un objeto al arreglo `exercises` del archivo:

```javascript
{ n: '7', title: 'Mi ejercicio', desc: 'Qué hace.', answers: ['7', 'dato 1', 'dato 2'] }
```

`answers` es la lista exacta de lo que el programa le pedirá a `input()`, en orden.

### 13.2 Agregar un archivo `.py`

1. Añade su texto en `SOURCES` con la clave `modulo/archivo.py` (usa `String.raw`).
2. Añade `{ name: 'archivo.py', summary: '...', exercises: [...] }` en `files` del módulo.

### 13.3 Agregar un módulo nuevo

1. Duplica una sección `<section class="module ...">` en `index.html` y cambia sus `id`.
2. Crea la clase `module--nuevo` con su `--mod-accent` en `style.css`.
3. Añade una entrada en `FOLDERS` y en `MODULES`, y un `<div class="explorer" data-module="nuevo">`.
4. Añade su botón en `.modbar` y en la ruta de aprendizaje.

### 13.4 Cambiar la paleta

Solo se editan las variables de `:root`, `[data-bs-theme="light"]` y `[data-bs-theme="dark"]`. Ningún componente tiene colores fijos, salvo la consola (`--term-*`) y el navbar, que son oscuros por diseño.

---

## 14. Índice rápido de funciones y métodos

| Nombre | Tipo | Qué hace | La llama |
|--------|------|----------|----------|
| `init()` | función | Arranca todo. | `DOMContentLoaded` |
| `initTheme()` | función | Interruptor de tema y persistencia. | `init` |
| `initScrollUI()` | función | Progreso, sombra del navbar, botón arriba. | `init` |
| `initReveal()` | función | Aparición al hacer scroll. | `init` |
| `initSpy()` | función | Módulo activo en la barra. | `init` |
| `initHero()` | función async | Consola escrita del hero. | `init` |
| `initStaticCode()` | función | Resalta y conecta copiar en `.codebox`. | `init` |
| `initExplorers()` | función | Crea un `Explorer` por módulo. | `init` |
| `initSearch()` | función | Buscador y atajos. | `init` |
| `copyText(text)` | función async | Copia al portapapeles con respaldo. | `Explorer.copy`, `initStaticCode` |
| `highlight(el, text)` | función | Pone el código y lo resalta. | `Explorer.selectFile` |
| `esc(text)` | función | Escapa HTML. | Todos los renders |
| `norm(text)` | función | Quita acentos y pasa a minúsculas. | `initSearch` |
| `sleep(ms)` | función | Pausa con promesa. | `initHero` |
| `Py.setStatus(s)` | método | Actualiza las etiquetas de estado. | `Py.load` |
| `Py.loadScript(src)` | método | Inserta `pyodide.js`. | `Py.load` |
| `Py.load()` | método | Carga Pyodide una sola vez. | `Py.run` |
| `Py.run(...)` | método async | Ejecuta un archivo con respuestas. | `Explorer.execute` |
| `adso_run(...)` | función Python | Ejecuta el archivo con `input()` simulado. | `Py.run` |
| `Explorer.build()` | método | Dibuja el HTML del explorador. | `constructor` |
| `Explorer.bind()` | método | Conecta eventos por delegación. | `constructor` |
| `Explorer.selectFile(i)` | método | Cambia de archivo. | `constructor`, clic, teclado |
| `Explorer.openFile(name)` | método | Abre un archivo por nombre. | buscador, botones relacionados |
| `Explorer.renderExercises()` | método | Lista de ejercicios. | `selectFile` |
| `Explorer.start(answers)` | método | Inicia una ejecución. | "Ejecutar", "Probar" |
| `Explorer.submit(value)` | método | Envía una respuesta de la consola. | tecla Enter |
| `Explorer.execute()` | método async | Ejecuta y redibuja. | `start`, `submit` |
| `Explorer.renderTerm()` | método | Dibuja la consola según el estado. | `execute`, `selectFile`, `reset` |

---

## 15. Índice rápido de clases CSS

| Clase | Grupo | Qué hace |
|-------|-------|----------|
| `.skip-link` | Accesibilidad | Salto al contenido, visible con foco. |
| `.wrap` | Layout | Contenedor centrado de 1180 px con relleno fluido. |
| `.read-progress` | Interfaz | Barra de progreso de lectura fija arriba. |
| `.main-header` | Navbar | Cabecera fija. |
| `.nav-container`, `.nav-logo`, `.nav-logo-img`, `.nav-toggle` | Navbar | Piezas del navbar de `trimestre-1`. |
| `.theme-switch`, `.theme-switch__knob` | Tema | Interruptor claro/oscuro. |
| `.theme-transition` | Tema | Transiciones temporales al cambiar de tema. |
| `.hero`, `.hero-grid`, `.hero-lead`, `.hero-pill`, `.hero-actions` | Hero | Portada. |
| `.hero-console`, `.hero-console__bar`, `.hero-console__body` | Hero | Consola animada. |
| `.t-prompt`, `.t-out`, `.t-cursor` | Hero | Prompt, salida y cursor de la consola. |
| `.btn-py`, `.btn-py-ghost`, `.btn-run`, `.btn-outline-sm`, `.copy-btn` | Botones | Variantes de botón. |
| `.section`, `.section-head`, `.section--route` | Layout | Secciones y sus títulos. |
| `.panel`, `.grid-2`, `.callout`, `.callout--info` | Contenido | Tarjetas, rejilla y avisos. |
| `.data-table`, `.table-scroll` | Contenido | Tablas con desplazamiento propio. |
| `.chip-list`, `.check-list`, `.sub-title`, `.pill` | Contenido | Listas, subtítulos y etiquetas. |
| `.codebox` | Código | Bloque de código estático con cabecera. |
| `.route`, `.route-track`, `.route-step`, `.route-step__num` | Ruta | Ruta de aprendizaje. |
| `.modbar`, `.modbar-link`, `.search-btn` | Módulos | Barra fija de módulos y botón de búsqueda. |
| `.module`, `.module--alt`, `.module--algoritmia`, `.module--poo`, `.module--modulos` | Módulos | Sección y acento de color. |
| `.module-head`, `.module-icon`, `.module-meta`, `.module-lead` | Módulos | Cabecera de módulo. |
| `.pillar-tabs`, `.pillar-pane` | POO | Pestañas y panel de los cinco elementos. |
| `.tree`, `.tree-node`, `.tree-node--root`, `.tree-children` | POO | Árbol de jerarquía. |
| `.remote`, `.remote-zone`, `.remote-buttons` | POO | Ejemplo del control remoto. |
| `.uml`, `.uml-name`, `.uml-section` | POO | Caja de clase UML. |
| `.import-map`, `.import-row`, `.import-file`, `.import-arrow` | Módulos | Mapa de importaciones. |
| `.seg-tabs`, `.mini-term` | Módulos | Control segmentado y terminal estática. |
| `.explorer`, `.exp-files`, `.exp-file`, `.exp-main` | Explorador | Estructura general. |
| `.exp-toolbar`, `.exp-filename`, `.exp-actions`, `.exp-summary`, `.exp-code` | Explorador | Barra, resumen y código. |
| `.exp-ex`, `.ex-list`, `.ex-row`, `.ex-num`, `.ex-title`, `.ex-desc`, `.ex-foot` | Explorador | Lista de ejercicios. |
| `.terminal`, `.term-bar`, `.term-status`, `.term-reset`, `.term-body` | Consola | Contenedor y barra. |
| `.term-out`, `.term-inputline`, `.term-prompt-text`, `.term-input` | Consola | Salida y entrada de datos. |
| `.term-error`, `.term-note`, `.term-end`, `.term-hint`, `.term-empty`, `.term-loading`, `.spinner` | Consola | Mensajes y estados. |
| `.tool-grid`, `.tool` | Recursos | Tarjetas de herramientas. |
| `.site-footer`, `.footer-grid`, `.footer-col`, `.footer-links`, `.footer-link`, `.footer-bottom` | Footer | Pie de página de tres columnas. |
| `.to-top` | Interfaz | Botón para volver arriba. |
| `.search-modal`, `.search-input`, `.search-results`, `.search-item`, `.search-tag`, `.search-empty` | Buscador | Modal de búsqueda. |
| `.reveal`, `.is-in` | Animación | Aparición al hacer scroll. |
| `.is-active`, `.is-scrolled`, `.is-visible`, `.is-copied`, `.is-flash` | Estado | Clases que pone JavaScript. |
| `.token.*` | Código | Colores de sintaxis de Prism. |

---

## 16. Índice de variables CSS

| Grupo | Variables |
|-------|-----------|
| Marca | `--py-blue`, `--py-blue-deep`, `--py-blue-night`, `--py-sky`, `--py-yellow`, `--py-yellow-deep` |
| Medidas | `--nav-h`, `--sub-h`, `--wrap`, `--radius`, `--radius-sm` |
| Tipografía | `--font-ui`, `--font-code` |
| Tema | `--bg`, `--bg-alt`, `--surface`, `--surface-2`, `--border`, `--text`, `--muted`, `--link`, `--on-accent`, `--code-bg`, `--shadow` |
| Hero | `--hero-a`, `--hero-b`, `--hero-text`, `--hero-muted` |
| Consola | `--term-bg`, `--term-bar`, `--term-text`, `--term-muted`, `--term-prompt`, `--term-err`, `--term-ok`, `--term-line` |
| Sintaxis | `--tok-comment`, `--tok-string`, `--tok-number`, `--tok-keyword`, `--tok-function`, `--tok-builtin`, `--tok-operator`, `--tok-decorator`, `--tok-class`, `--tok-punct` |
| Módulo | `--mod-accent` |

---

## 17. Referencias

- [Bootstrap 5.3: modo oscuro y `data-bs-theme`](https://getbootstrap.com/docs/5.3/customize/color-modes/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Prism: plugin de números de línea](https://prismjs.com/plugins/line-numbers/)
- [Pyodide: documentación](https://pyodide.org/en/stable/)
- [Python: `runpy`](https://docs.python.org/3/library/runpy.html)
- [MDN: `IntersectionObserver`](https://developer.mozilla.org/es/docs/Web/API/IntersectionObserver)
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/es/docs/Web/CSS/@media/prefers-reduced-motion)
- [MDN: `String.raw`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/raw)
- [python.org](https://www.python.org/): referencia visual del diseño

---

> Fin del changelog del commit `5.3.4.1-1 - code: ./trimestre-3/04-python/ improve UI/IX`.