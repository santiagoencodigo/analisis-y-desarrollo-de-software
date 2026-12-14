# 01-caracteristicas-tecnicas-interfaz

**Fecha:** 13 de diciembre de 2026

**Commit:** `5.4.1-2 - docs: ./trimestre-4/01-interfaz-grafica/ upload 01-caracteristicas-tecnicas-interfaz.md`

**Resumen:**
Este documento marca el inicio del cuarto trimestre en el programa de Análisis y Desarrollo de Software. Se enfoca en la competencia de determinar las características técnicas de la interfaz gráfica adoptando estándares de presentación. A lo largo del texto, se explora la introducción al lenguaje HTML, su estructura básica, los editores de código recomendados, el uso de etiquetas y atributos fundamentales, y se aclara por qué HTML es un lenguaje de marcado y no de programación, explorando sus aplicaciones en el mundo real y los elementos estructurales que definiremos en las carpetas 01 y 02 del módulo.

---

## Tabla de contenido
1. [Un nuevo comienzo: El cuarto trimestre y la interfaz gráfica](#un-nuevo-comienzo-el-cuarto-trimestre-y-la-interfaz-gráfica)
2. [Análisis de la competencia: Determinar las características técnicas de la interfaz gráfica](#análisis-de-la-competencia-determinar-las-características-técnicas-de-la-interfaz-gráfica)
3. [Resumen del contexto](#resumen-del-contexto)
4. [Introducción a HTML](#introducción-a-html)
5. [Generalidades de HTML](#generalidades-de-html)
6. [Estructura de una página HTML](#estructura-de-una-página-html)
7. [Editores de código recomendados](#editores-de-código-recomendados)
8. [Etiquetas básicas y ejemplos de código](#etiquetas-básicas-y-ejemplos-de-código)
9. [Atributos en HTML](#atributos-en-html)
10. [¿Por qué HTML no es un lenguaje de programación?](#por-qué-html-no-es-un-lenguaje-de-programación)
11. [Ejemplos aplicados a la vida real](#ejemplos-aplicados-a-la-vida-real)

---

## Un nuevo comienzo: El cuarto trimestre y la interfaz gráfica

Fue emocionante poder iniciar con el componente de interfaz gráfica en este cuarto trimestre. Desde el principio de mi formación, esta es la parte que más me ha gustado y en la que siempre quise desempeñarme de la mejor manera: el buen uso de HTML con CSS, la maquetación, la creación de experiencias visuales atractivas y funcionales. Después de haber recorrido los trimestres anteriores, llegar a este punto se siente como un gran paso hacia el área que realmente me apasiona.

## Análisis de la competencia: Determinar las características técnicas de la interfaz gráfica

La competencia que guía este módulo es: *Determinar las características técnicas de la interfaz gráfica del software adoptando estándares de presentación*. 

Me parece sumamente interesante analizar esta competencia. A veces, por estar tanto tiempo inmerso en el tema, se me olvida que todo esto (el uso de etiquetas, las clases, los selectores, las conexiones con bases de datos, las implementaciones de SEO y demás elementos técnicos a nivel de programación) es precisamente lo que constituye una "característica técnica de la interfaz gráfica". Al principio no tenía tanta consciencia de que así es como se le nombra formalmente al trabajo diario. Sin embargo, al comprender los estándares de presentación, caigo en cuenta de que es un tema de nicho sumamente técnico, pero que al mismo tiempo es la base de cualquier desarrollo de software moderno.

## Resumen del contexto

El World Wide Web Consortium (W3C) es el organismo que establece las normas para el desarrollo y uso de tecnologías web. Nos dice que el lenguaje HTML se compone de elementos formados por una etiqueta de apertura, un contenido y, en la mayoría de los casos, una etiqueta de cierre. En la etiqueta de apertura podemos incluir atributos con determinados valores, y todo debe ir encerrado entre los signos de menor `<` y mayor `>`.

El dinamismo de los sitios web se consigue con lenguajes de programación como PHP y gestores de bases de datos relacionales como MySQL o no SQL como MongoDB. La evolución de una página web se puede entender de la siguiente manera:

*   **Página Web = HTML + CSS**: El HTML aporta el contenido y el CSS el diseño.
*   **Página Web = HTML + CSS + JS**: Se añade interactividad con JavaScript.
*   **Página Web = HTML + CSS + JS + PHP + MySQL**: Se logran sitios web dinámicos con lógica de servidor y bases de datos.

## Introducción a HTML

HTML significa *HyperText Markup Language* (Lenguaje de Marcado de Hipertexto). Es el lenguaje estándar para crear páginas web. Su función principal es describir la estructura de una página. Consiste en una serie de elementos que le dicen al navegador cómo mostrar el contenido. Las etiquetas HTML etiquetan piezas de contenido como "encabezado", "párrafo", "tabla", etc. Los navegadores no muestran las etiquetas, pero las usan para representar el contenido.

## Generalidades de HTML

*   **El propósito de un navegador web** (Chrome, Edge, Firefox, Safari) es leer documentos HTML y mostrarlos.
*   **La declaración `<!DOCTYPE html>`** representa el tipo de documento y ayuda a los navegadores a mostrar las páginas web correctamente.
*   **El elemento `<html>`** es el elemento raíz de una página.
*   **El elemento `<head>`** contiene metainformación sobre el documento (como el título).
*   **El elemento `<body>`** contiene el contenido visible de la página.
*   **Los elementos `<h1>` a `<h6>`** definen encabezados de diferentes tamaños.
*   **El elemento `<p>`** define un párrafo.

## Estructura de una página HTML

Solo el contenido dentro de la sección `<body>` se muestra en un navegador. La estructura básica es la siguiente:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Page title</title>
</head>
<body>
    <h1>This is a heading</h1>
    <p>This is a paragraph.</p>
    <p>This is another paragraph.</p>
</body>
</html>
```

## Editores de código recomendados

Las páginas web se pueden crear y modificar utilizando editores HTML simples o profesionales. Algunos de los más importantes y utilizados en la industria son:

*   **Visual Studio Code**: Es el editor más popular actualmente, gratuito y altamente personalizable. [Descargar VS Code](https://code.visualstudio.com/)
*   **Sublime Text**: Un editor muy ligero y rápido, preferido por muchos desarrolladores. [Descargar Sublime Text](https://www.sublimetext.com/)
*   **Notepad++**: Un clásico en Windows, sencillo pero potente para edición de texto plano. [Descargar Notepad++](https://notepad-plus-plus.org/)
*   **Bloc de notas**: La opción más básica que viene integrada en el sistema operativo (Windows).

*Nota: Al guardar un archivo HTML, es importante usar la codificación UTF-8 y guardarlo con la extensión `.html`.*

## Etiquetas básicas y ejemplos de código

A continuación, se presentan los ejemplos básicos de HTML con sus respectivas explicaciones.

**Documentos HTML**
Todos los documentos HTML deben comenzar con una declaración de tipo de documento.
```html
<!DOCTYPE html>
<html>
<body>
    <h1>My First Heading</h1>
    <p>My first paragraph.</p>
</body>
</html>
```

**Encabezados HTML**
Se definen con las etiquetas `<h1>` a `<h6>`. El `<h1>` es el más importante y el `<h6>` el menos importante.
```html
<!DOCTYPE html>
<html>
<body>
    <h1>This is heading 1</h1>
    <h2>This is heading 2</h2>
    <h3>This is heading 3</h3>
    <h4>This is heading 4</h4>
    <h5>This is heading 5</h5>
    <h6>This is heading 6</h6>
</body>
</html>
```

**Párrafos HTML**
Se definen con la etiqueta `<p>`.
```html
<!DOCTYPE html>
<html>
<body>
    <p>This is a paragraph.</p>
    <p>This is another paragraph.</p>
</body>
</html>
```

**Enlaces HTML**
Se definen con la etiqueta `<a>`. El destino se especifica en el atributo `href`.
```html
<!DOCTYPE html>
<html>
<body>
    <h2>HTML Links</h2>
    <p>HTML links are defined with the a tag:</p>
    <a href="https://www.w3schools.com">This is a link</a>
</body>
</html>
```

**Imágenes HTML**
Se definen con la etiqueta `<img>`. El archivo fuente (`src`), el texto alternativo (`alt`), el ancho y la altura se proporcionan como atributos.
```html
<!DOCTYPE html>
<html>
<body>
    <h2>HTML Images</h2>
    <p>HTML images are defined with the img tag:</p>
    <img src="w3schools.jpg" alt="W3Schools.com" width="104" height="142">
</body>
</html>
```

## Atributos en HTML

Los atributos se utilizan para proporcionar información adicional sobre los elementos HTML. Siempre se especifican en la etiqueta de apertura y suelen tener la forma `nombre="valor"`.
*   `href`: Especifica la URL de destino en un enlace (`<a>`).
*   `src`: Especifica la ruta de la imagen en una etiqueta `<img>`.
*   `alt`: Proporciona un texto alternativo para una imagen si no se puede cargar.
*   `width` y `height`: Definen el tamaño de una imagen.
*   `class`: Se utiliza para asignar una o varias clases a un elemento, permitiendo aplicar estilos CSS o manipularlo con JavaScript.

## ¿Por qué HTML no es un lenguaje de programación?

Es muy común que al iniciar en el desarrollo de software se confunda HTML con un lenguaje de programación. Sin embargo, HTML es un **lenguaje de marcado**. 

La diferencia principal radica en que los lenguajes de programación (como JavaScript, Python o PHP) tienen lógica: pueden ejecutar operaciones matemáticas, usar condicionales (`if/else`), bucles (`for`, `while`) y tomar decisiones. HTML, por su parte, **no tiene lógica ni capacidad de procesamiento**. Su única función es estructurar y describir el contenido para que el navegador sepa cómo mostrarlo.

### ¿Qué trabajos se hacen con HTML?

*   **Desarrollador Frontend**: Es el rol principal. Se encarga de convertir los diseños de UI/UX en código HTML y CSS funcional.
*   **Especialista en SEO**: Utiliza las etiquetas semánticas de HTML para mejorar el posicionamiento de un sitio web en los motores de búsqueda.
*   **Maquetador Web**: Se enfoca en la estructura y el diseño visual del sitio.
*   **Gestor de Contenido Web**: Administra y actualiza sitios web creados con diferentes CMS, ajustando la estructura HTML.

### ¿Qué se puede y qué no se puede hacer con HTML?

**Lo que sí se puede hacer:**
*   Crear la estructura de cualquier sitio web (texto, imágenes, videos).
*   Insertar formularios básicos para recopilar información.
*   Establecer enlaces entre diferentes páginas (hipervínculos).
*   Definir la semántica del contenido (qué es un título, qué es un artículo, qué es un pie de página).

**Lo que NO se puede hacer:**
*   Realizar cálculos matemáticos o lógica compleja.
*   Crear animaciones avanzadas (para eso se necesita CSS o JavaScript).
*   Conectarse a bases de datos directamente (se necesita PHP, Node.js, etc.).
*   Manejar el inicio de sesión de usuarios sin un lenguaje del lado del servidor.

## Ejemplos aplicados a la vida real

*   **Sitios web de comercio electrónico (E-commerce)**: HTML estructura los listados de productos, las fichas de cada artículo, el carrito de compras y los formularios de pago. Sin la estructura HTML, no podríamos ver las imágenes o precios de los productos.
*   **Periódicos y blogs**: El uso de etiquetas semánticas como `<article>` o `<section>` es clave para que los motores de búsqueda (Google) entiendan de qué trata la noticia y la posicionen correctamente.
*   **Portafolios profesionales**: Un portafolio web utiliza HTML para estructurar la presentación de proyectos, las biografías y los formularios de contacto.
*   **Documentación técnica**: Plataformas como la que usas en este repositorio (GitHub) se basan en Markdown, que es un primo hermano de HTML. Entender HTML te permite entender cómo se renderizan las páginas web en todo el mundo.

Este es solo el inicio.

<img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExd3R3NGVoZWRqM2drMTBxcTJsaGhsbWlwaWtldGd5ejB0c3pzamhyMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/SFQFncR8CIH9aDxdXl/giphy.gif">

> Gracias por leer.