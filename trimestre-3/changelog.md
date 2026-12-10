# changelog

**Fecha:** 9 de diciembre de 2026

**Commit:** 5.3.1-1 - code: ./trimestre-3/ update index.html & upload changelog (improve UI/IX trimestre-3)

## Tabla de contenido

1. [El problema de los archivos movidos](#el-problema-de-los-archivos-movidos)
2. [La lógica anterior y el renderizado de Markdown](#la-lógica-anterior-y-el-renderizado-de-markdown)
3. [Mi nueva visión para el Trimestre 3](#mi-nueva-visión-para-el-trimestre-3)
4. [Análisis de la estructura y nuevas secciones](#análisis-de-la-estructura-y-nuevas-secciones)
5. [Implementación de la UI/UX y código destacado](#implementación-de-la-uiux-y-código-destacado)

## El problema de los archivos movidos

Durante el desarrollo y la organización de mi repositorio, me encontré con un problema bastante particular. En la versión anterior de este `index.html`, el JavaScript tenía la tarea de buscar y renderizar dinámicamente los archivos `.md` (Markdown) para mostrarlos en tarjetas dentro de la página.

El problema surgió porque, a medida que el proyecto creció y decidí organizar mejor las carpetas (metiendo los archivos `.md` dentro de subcarpetas como `01-investigacion/pages/` o `03-databases/`), las rutas estáticas que estaban hardcodeadas en el JavaScript dejaron de coincidir. 

Cada vez que abría la página, me topaba con el clásico mensaje: *"Error al cargar el archivo. Verifica que existe"*. Aunque la interfaz visualmente era muy bonita y el concepto de cargar los README dinámicamente era genial, pero queria mostrar la información de una forma más creativa y bonita.

## La lógica anterior y el renderizado de Markdown

En la versión antigua, utilizaba una lógica bastante robusta para intentar mostrar todo. Usaba la librería `marked.js` para convertir el texto Markdown a HTML y luego inyectarlo en el DOM.

El script definía un arreglo de objetos con las rutas de los archivos, creaba las tarjetas en el DOM, y luego hacía un `fetch()` a cada archivo. Aquí un fragmento de cómo se veía esa lógica de carga y el famoso error:

```javascript
// --- Cargar contenido Markdown ---
function loadMarkdown(file, elementId) {
    fetch(file)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            return response.text();
        })
        .then(text => {
            const html = marked.parse(text);
            const target = document.getElementById(elementId);
            if (target) {
                target.innerHTML = html;
            }
        })
        .catch(err => {
            console.error(`Error cargando ${file}:`, err);
            const target = document.getElementById(elementId);
            if (target) {
                target.innerHTML = `
                    <p style="color: #f85149; text-align: center; padding: 2rem 0;">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        Error al cargar el archivo. Verifica que existe.
                    </p>
                `;
            }
        });
}
```

También tenía un script dedicado exclusivamente a manejar el menú hamburguesa en dispositivos móviles, controlando las clases de Bootstrap y añadiendo un overlay oscuro:

```javascript
/* SCRIPTS PARA EL MENÚ HAMBURGUESA */
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navbarNav');

    if (navToggle && navMenu) {
        let navOverlay = document.querySelector('.nav-overlay');
        if (!navOverlay) {
            navOverlay = document.createElement('div');
            navOverlay.className = 'nav-overlay';
            document.body.appendChild(navOverlay);
        }

        function toggleMenu() {
            const isOpen = navMenu.classList.contains('show');
            navMenu.classList.toggle('show');
            navToggle.classList.toggle('active');
            navOverlay.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', !isOpen);
            document.body.style.overflow = !isOpen ? 'hidden' : '';
        }

        navToggle.addEventListener('click', toggleMenu);
        
        // ... (resto de la lógica de cierre del menú)
    }
});
```

## Mi nueva visión para el Trimestre 3

Para esta nueva versión, tenía muy claro lo que quería hacer. Decidí abandonar la carga dinámica de Markdown (que era frágil por las rutas) y apostar por un `index.html` estático, robusto y visualmente impresionante. 

Mis requerimientos y la visión fueron los siguientes:

1. **Integración con el ecosistema:** Utilizar estrictamente `templates.css` y `templates.js`, complementando con CSS embebido para lograr un diseño único.
2. **Creatividad visual:** Cambiar la tipografía a una fuente más moderna (elegí **Space Grotesk**). Además, incorporar un fondo de partículas interactivas (`particle.js`), basándome en la prueba que hice en `fondo_opcion2.html`.
3. **Estructura y contenido:** Mapear absolutamente todos los proyectos (investigación, JavaScript, bases de datos, Python y la prueba técnica). Cada tarjeta debía tener su imagen correcta (revisando la carpeta `Assets`), su nombre, descripción y un enlace directo. Todo numerado secuencialmente.

## Análisis de la estructura y nuevas secciones

Para lograr esto, dividí el documento en secciones lógicas que corresponden a las carpetas del proyecto:
*   `01. Investigación Aplicada`
*   `02. Lógica y Dinamismo con JavaScript`
*   `03. Bases de Datos y SQL`
*   `04. Algoritmia y Python`
*   `05. Prueba Técnica`

Para las secciones de **JavaScript, Python y Prueba Técnica**, rompí el molde del grid tradicional de tarjetas. En su lugar, creé un diseño a dos columnas (`.js-split-layout`). Para JavaScript, la información va a la izquierda y la tarjeta gigante a la derecha; para Python y la Prueba Técnica, invertí el orden (tarjeta a la izquierda, info a la derecha) para darle dinamismo visual a la página.

## Implementación de la UI/UX y código destacado

### El Fondo de Partículas y el Theme Switcher
Uno de los mayores retos fue integrar las partículas sin que chocaran con el sistema de temas (modo claro/oscuro). Para solucionarlo, adapté el script para que escuche los cambios en el atributo `data-theme` de la etiqueta `<html>`. 

```javascript
// Obtener el color de las partículas según el tema actual
function getParticleColor() {
    const theme = document.documentElement.getAttribute('data-theme') || 'blue';
    
    if (theme === 'light') return "#334155"; // Gris oscuro para modo claro
    if (theme === 'dark') return "#ffffff";  // Blanco para modo oscuro puro
    
    // Para otros temas, usar el color de acento de templates.css
    const computedStyle = getComputedStyle(document.documentElement);
    return computedStyle.getPropertyValue('--color-accent').trim() || "#3b82f6";
}
```

### El Efecto Glassmorphism en las Tarjetas
Para que las partículas se vieran detrás de las tarjetas, apliqué un efecto de vidrio templado utilizando `backdrop-filter`.

```css
.t3-card {
    background: var(--t3-card-bg); /* Fondo semitransparente */
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--t3-card-border);
    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}
```

### El Footer Complementado
Finalmente, rediseñé el footer para que estuviera a la altura del resto de la página. Lo dividí en 4 columnas utilizando CSS Grid, añadí un sistema de badges para las tecnologías, enlaces rápidos y un botón para volver arriba, todo manteniendo la estética de "vidrio" para no tapar el fondo.

Con estos cambios, no solo solucioné el error de las rutas de los archivos, sino que transformé por completo el `index.html` del trimestre 3 en una pieza de portafolio moderna y funcional.