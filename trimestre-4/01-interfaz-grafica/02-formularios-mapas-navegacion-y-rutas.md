# 02-formularios-mapas-navegacion-y-rutas

**Fecha:** 15 de diciembre de 2026

**Commit:** `5.4.1-3 - docs: ./trimestre-4/01-interfaz-grafica/ upload 02-formularios-mapas-navegacion-y-rutas.md`

**Resumen:**
Este documento integra los conceptos fundamentales sobre la construcción de formularios en HTML, el diseño de flujos y mapas de navegación, la resolución de problemas con rutas absolutas y relativas, los elementos estructurales semánticos de HTML5 y un cuestionario de refuerzo sobre HTML y CSS. Se desarrolla un flujo completo de cuatro pasos (Registro, Encuesta, Login y Confirmación) con su respectivo código, se representan los seis tipos de mapas de navegación mediante diagramas esquemáticos y se explica por qué las rutas con barra inicial fallan en entornos locales.

---

## Tabla de contenido

1. [Formularios en HTML](#1-formularios-en-html)
2. [Flujo práctico: Registro, Encuesta, Login y Confirmación](#2-flujo-práctico-registro-encuesta-login-y-confirmación)
3. [Mapas de navegación](#3-mapas-de-navegación)
4. [Problema de las rutas en HTML: absolutas vs relativas](#4-problema-de-las-rutas-en-html-absolutas-vs-relativas)
5. [Elementos estructurales de HTML5](#5-elementos-estructurales-de-html5)
6. [Cuestionario de conocimientos: HTML y CSS](#6-cuestionario-de-conocimientos-html-y-css)

---

## 1. Formularios en HTML

Los formularios HTML son el mecanismo principal para que el usuario introduzca datos y los envíe a un servidor o los procese mediante JavaScript. Se construyen con la etiqueta `<form>` y una serie de controles (`<input>`, `<select>`, `<textarea>`, `<button>`).

### Etiquetas y atributos clave

- `<form>`: Contenedor del formulario. Atributos importantes:
  - `action`: URL donde se envían los datos.
  - `method`: Método HTTP (`GET` o `POST`).
- `<fieldset>`: Agrupa un conjunto de controles relacionados. Se suele acompañar de `<legend>` para darle un título visible al recuadro.
- `<label>`: Asocia un texto descriptivo a un control mediante el atributo `for` (que debe coincidir con el `id` del control).
- `<input>`: Control de entrada. Su comportamiento depende del atributo `type`:
  - `text`: Texto de una línea.
  - `email`: Correo electrónico (incluye validación básica).
  - `password`: Contraseña (oculta los caracteres).
  - `date`: Selector de fecha.
  - `number`: Número.
  - `radio`: Selección única dentro de un grupo (todos con el mismo `name`).
  - `checkbox`: Selección múltiple.
  - `range`: Control deslizante para rangos numéricos.
- `<select>` y `<option>`: Lista desplegable.
- `<button>`: Botón de envío (`type="submit"`) o de acción (`type="button"`).

```html
<form action="procesar.php" method="POST">
    <fieldset>
        <legend>Datos personales</legend>

        <label for="nombre">Nombre:</label>
        <input type="text" id="nombre" name="nombre" required>

        <label for="correo">Correo:</label>
        <input type="email" id="correo" name="correo" required>

        <button type="submit">Enviar</button>
    </fieldset>
</form>
```

---

## 2. Flujo práctico: Registro, Encuesta, Login y Confirmación

El instructivo plantea un flujo secuencial de cuatro pantallas:

`Registro -> Encuesta -> Login -> Confirmación`

A continuación se muestra la estructura y el código de cada una de las pantallas.

### Paso 1: Registro de Usuario (`registro.html`)

Captura datos personales básicos dentro de un `fieldset` con leyenda "Datos personales". Incluye campos de texto, correo, fecha de nacimiento y edad.

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Registro de Usuario</title>
</head>
<body>
    <h1>Registro de Usuario</h1>

    <form action="encuesta.html" method="GET">
        <fieldset>
            <legend>Datos personales</legend>

            <label for="nombre">Nombre:</label>
            <input type="text" id="nombre" name="nombre" required><br><br>

            <label for="correo">Correo:</label>
            <input type="email" id="correo" name="correo" required><br><br>

            <label for="fecha">Fecha de nacimiento:</label>
            <input type="date" id="fecha" name="fecha"><br><br>

            <label for="edad">Edad:</label>
            <input type="number" id="edad" name="edad" min="0" max="120"><br><br>

            <button type="submit">Continuar</button>
        </fieldset>
    </form>
</body>
</html>
```

**Explicación:**
- `action="encuesta.html"` indica que al pulsar "Continuar" se navega a la siguiente página del flujo.
- `type="date"` genera el selector de fecha con formato `dd/mm/aaaa` que se observa en la captura.
- `type="number"` restringe la edad a valores numéricos.

### Paso 2: Encuesta de Preferencias (`encuesta.html`)

Presenta tres grupos de controles dentro de `fieldsets` separados: tipo de usuario (radio), intereses (checkbox) y nivel/ubicación (range y select).

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Encuesta de Preferencias</title>
</head>
<body>
    <h1>Encuesta de Preferencias</h1>

    <form action="login.html" method="GET">
        <fieldset>
            <legend>Tipo de usuario</legend>
            <input type="radio" id="estudiante" name="tipo" value="estudiante">
            <label for="estudiante">Estudiante</label>

            <input type="radio" id="docente" name="tipo" value="docente">
            <label for="docente">Docente</label>
        </fieldset>

        <fieldset>
            <legend>Intereses</legend>
            <input type="checkbox" id="prog" name="intereses" value="programacion">
            <label for="prog">Programación</label><br>

            <input type="checkbox" id="diseno" name="intereses" value="diseno">
            <label for="diseno">Diseño</label><br>

            <input type="checkbox" id="marketing" name="intereses" value="marketing">
            <label for="marketing">Marketing</label>
        </fieldset>

        <fieldset>
            <legend>Nivel y ubicación</legend>

            <label for="nivel">Nivel web (0-10):</label>
            <input type="range" id="nivel" name="nivel" min="0" max="10" value="5">
            <span>5</span><br><br>

            <label for="ciudad">Ciudad:</label>
            <select id="ciudad" name="ciudad">
                <option value="">Seleccione ciudad</option>
                <option value="bogota">Bogotá</option>
                <option value="medellin">Medellín</option>
                <option value="cali">Cali</option>
            </select>
        </fieldset>

        <button type="submit">Continuar al Login</button>
    </form>
</body>
</html>
```

**Explicación:**
- Los `input type="radio"` comparten `name="tipo"` para que solo se pueda seleccionar una opción.
- Los `input type="checkbox"` permiten seleccionar varios intereses a la vez.
- `input type="range"` con `min="0"` y `max="10"` genera el deslizador mostrado en la captura.
- El `<select>` con `<option value="">Seleccione ciudad</option>` funciona como opción por defecto.

### Paso 3: Inicio de Sesión (`login.html`)

Solicita correo y contraseña. Se agrupa bajo la leyenda "Acceso al sistema".

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Inicio de Sesión</title>
</head>
<body>
    <h1>Inicio de Sesión</h1>

    <form action="confirmacion.html" method="GET">
        <fieldset>
            <legend>Acceso al sistema</legend>

            <label for="correo">Correo:</label>
            <input type="email" id="correo" name="correo" required><br><br>

            <label for="contrasena">Contraseña:</label>
            <input type="password" id="contrasena" name="contrasena" required><br><br>

            <button type="submit">Ingresar</button>
        </fieldset>
    </form>
</body>
</html>
```

**Explicación:**
- `type="password"` oculta los caracteres introducidos.
- Al enviar, redirige a `confirmacion.html`.

### Paso 4: Confirmación (`confirmacion.html`)

Muestra el mensaje final de éxito y un enlace para volver al inicio del flujo.

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Proceso finalizado</title>
</head>
<body>
    <h1>Proceso finalizado</h1>

    <fieldset>
        <legend>Resultado</legend>
        <p>Registro completado correctamente.</p>
        <p>Gracias por usar el sistema.</p>
    </fieldset>

    <br>
    <a href="registro.html">Volver al inicio</a>
</body>
</html>
```

**Explicación:**
- Se utiliza un `fieldset` con leyenda "Resultado" para mantener la coherencia visual con las pantallas anteriores.
- El enlace `<a href="registro.html">` utiliza una ruta relativa simple (sin barra inicial), lo que garantiza que funcione tanto en local como en servidor.

---

## 3. Mapas de navegación

Un mapa de navegación es una representación esquemática de los principales conceptos o páginas de un espacio de información y de las interrelaciones entre ellos. Su objetivo es evitar el desbordamiento cognitivo del usuario y orientar sus procesos de exploración y recuperación de información. Puede ser textual o gráfica.

### 3.1 Navegación lineal

El usuario avanza secuencialmente de una página a la siguiente, sin bifurcaciones. Es típica de procesos de registro, tutoriales o checkout.

```text
[ Inicio ] ---> [ Pagina 1 ] ---> [ Pagina 2 ] ---> [ Pagina 3 ] ---> [ Fin ]
```

### 3.2 Navegación lineal en estrella

Existe una página central (índice o inicio) desde la cual se accede a varias páginas hijas y se regresa siempre al centro. Es útil para menús principales o hubs de categorías.

```text
                    [ Pagina 3 ]
                         ^
                         |
[ Pagina 1 ] <------> [ Inicio / Index ] <------> [ Pagina 4 ]
                         |
                         v
                    [ Pagina 2 ]
```

### 3.3 Navegación jerárquica

Estructura de árbol: desde un inicio se desciende a niveles superiores y luego a subniveles. Es el modelo clásico de un sitio web organizado por categorías y subcategorías.

```text
                         [ Inicio / Index ]
                        /        |         \
                       v         v          v
                [ Pagina 1 ] [ Pagina 2 ] [ Pagina 3 ]
                  /     \       /     \       /     \
                [ ]     [ ]   [ ]     [ ]   [ ]     [ ]
```

### 3.4 Navegación no lineal

Similar a la jerárquica, pero con enlaces cruzados entre páginas del mismo nivel o de niveles distintos, permitiendo saltos directos sin pasar por el inicio.

```text
                         [ Inicio / Index ]
                        /        |         \
                       v         v          v
                [ Pagina 1 ] <-> [ Pagina 2 ] <-> [ Pagina 3 ]
                    |  ^           |  ^            |  ^
                    v  |           v  |            v  |
                  [ ]  +--------> [ ] +----------> [ ]
```

### 3.5 Navegación compuesta

Combina varios modelos (lineal + jerárquico + enlaces cruzados) en un mismo flujo. Es común en aplicaciones web complejas donde conviven asistentes paso a paso con secciones ramificadas.

```text
                        [ Inicio ]
                       /    |     \
                      v     v      v
                [ Paso 1 ] -> [ Paso 2 ] -> [ Paso 3 ] -> [ Fin ]
                                   |            |
                                   v            v
                                [ Sub A ] <-> [ Sub B ]
                                   |
                                   v
                                [ Sub C ]
```

### 3.6 Navegación múltiple

Todos los nodos están interconectados entre sí, sin una jerarquía clara. Es propio de wikis, grafos de conocimiento o sistemas de documentación hipertextual densa.

```text
         ( Nodo A ) <=========> ( Nodo B )
            ^  \\                  //  ^
            ||   \\              //   ||
            ||    \\            //    ||
            ||     \\          //     ||
            v       v          v       v
         ( Nodo C ) <=========> ( Nodo D )
              \       \      /       /
               \       \    /       /
                v       v  v       v
                     ( Nodo E )
```

### 3.7 Casos ejemplo: Sitemap

Un sitemap (mapa del sitio) es una representación jerárquica de las secciones de un sitio web. Ejemplo clásico:

```text
                                [ Home ]
                    _______________|_______________
                   |               |               |
                   v               v               v
              [ About ]       [ Pages ]       [ Services ]
               /    \                           /    |    \
              v      v                         v     v     v
        [ History ] [ FAQ ]               [ Free ] [ Premium ] [ Cases ]
```

---

## 4. Problema de las rutas en HTML: absolutas vs relativas

En HTML, la forma en que se escribe el atributo `href` o `src` determina desde dónde busca el navegador el recurso. Existen tres formas principales:

### 4.1 Ruta absoluta desde la raíz del sitio (`/ruta`)

Si se escribe:

```html
<a href="/pagina/index.html">Ir</a>
```

La barra inicial `/` indica **la raíz del sitio (dominio)**, no la carpeta donde está el archivo actual.

- En producción (`https://misitio.com/`) el navegador busca `https://misitio.com/pagina/index.html`. Funciona si la carpeta existe en la raíz.
- En local abriendo el archivo directamente (`file:///C:/proyecto/pagina1/home.html`), el navegador intenta ir a `file:///pagina/index.html`, que no existe. Por eso falla.
- En un servidor local con subcarpeta (`http://localhost/miweb/home.html`), `/pagina/index.html` apunta a `http://localhost/pagina/index.html`, no a `http://localhost/miweb/pagina/index.html`. También falla si el proyecto está dentro de una subcarpeta.

### 4.2 Ruta relativa desde la carpeta actual (`ruta`)

Si se escribe:

```html
<a href="pagina/index.html">Ir</a>
```

El navegador busca desde la carpeta donde está el archivo actual. Ejemplo:

```text
C:/proyecto/home.html
C:/proyecto/pagina/index.html
```

Funciona perfectamente tanto en local como en servidor, siempre que se mantenga la estructura de carpetas.

### 4.3 Ruta relativa subiendo un nivel (`../ruta`)

Si el archivo actual está dentro de una subcarpeta y se quiere ir a una carpeta hermana o superior:

```html
<a href="../pagina/index.html">Ir</a>
```

`../` sube un nivel en el árbol de directorios.

### 4.4 Regla rápida para recordar

| Forma | Significado | Cuándo usarla |
|-------|-------------|---------------|
| `/ruta` | Desde la raíz del sitio (dominio) | Producción con carpeta en raíz o servidor configurado con esa raíz |
| `ruta` | Desde la carpeta actual | Archivos en la misma carpeta o subcarpetas directas |
| `../ruta` | Subir un nivel y luego entrar | Archivos en carpetas hermanas o superiores |

### 4.5 Recomendación segura

Para proyectos locales, Live Server de VS Code, XAMPP o hosting real, se recomienda usar **rutas relativas** (`pagina/index.html` o `../pagina/index.html`) salvo que se tenga pleno control de la raíz del servidor. Si se necesita una ruta absoluta desde el proyecto, debe incluir el nombre de la carpeta raíz del proyecto: `/miweb/pagina/index.html`.

---

## 5. Elementos estructurales de HTML5

HTML5 introdujo etiquetas semánticas que describen el propósito del contenido, mejorando la accesibilidad y el SEO. El siguiente esquema representa la organización típica de una página:

```text
+---------------------------------------------------------------+
|                          <header>                             |
+---------------------------------------------------------------+
|                            <nav>                              |
+---------------------------------------------------------------+
|  +---------------------------+  +---------------------------+ |
|  |        <section>          |  |        <section>          | |
|  |  +---------------------+  |  |  +---------------------+  | |
|  |  |     <article>       |  |  |  |     <article>       |  | |
|  |  |                     |  |  |  |                     |  | |
|  |  +---------------------+  |  |  +---------------------+  | |
|  +---------------------------+  +---------------------------+ |
|  +---------------------------------------------------------+  |
|  |                       <section>                         |  |
|  |  +---------------------------------------------------+  |  |
|  |  |                    <article>                      |  |  |
|  |  +---------------------------------------------------+  |  |
|  +---------------------------------------------------------+  |
+---------------------------------------------------------------+
|                          <footer>                             |
+---------------------------------------------------------------+
```

**Significado de cada etiqueta:**
- `<header>`: Cabecera de la página o de una sección. Suele contener el título, logotipo y metadatos.
- `<nav>`: Bloque de enlaces de navegación principal.
- `<section>`: Agrupación temática de contenido. Debe tener un encabezado (aunque sea oculto).
- `<article>`: Contenido independiente y autocontenido (una entrada de blog, una noticia, una tarjeta de producto).
- `<aside>`: Contenido tangencial o complementario (barras laterales, anuncios, notas relacionadas).
- `<footer>`: Pie de página o de sección con información de autoría, derechos, enlaces secundarios.
- `<body>`: Contenedor general del contenido visible del documento.

Ejemplo de código que reproduce esta estructura:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Estructura semántica HTML5</title>
</head>
<body>

    <header>
        <h1>Nombre del sitio</h1>
    </header>

    <nav>
        <a href="#inicio">Inicio</a> |
        <a href="#servicios">Servicios</a> |
        <a href="#contacto">Contacto</a>
    </nav>

    <main>
        <section>
            <article>
                <h2>Artículo principal</h2>
                <p>Contenido del artículo.</p>
            </article>
            <article>
                <h2>Artículo secundario</h2>
                <p>Contenido del artículo.</p>
            </article>
        </section>

        <section>
            <article>
                <h2>Otro artículo</h2>
                <p>Contenido adicional.</p>
            </article>
        </section>
    </main>

    <footer>
        <p>Derechos reservados 2026</p>
    </footer>

</body>
</html>
```

---

## 6. Cuestionario de conocimientos: HTML y CSS

A continuación se recopilan las preguntas del formulario de evaluación con su respuesta correcta y una breve explicación.

### Pregunta 1: ¿Qué significa HTML?

- [ ] HyperText Machine Language
- [x] **HyperText Markup Language**
- [ ] Hyper Transfer Markup Language

**Respuesta correcta:** HyperText Markup Language (Lenguaje de Marcado de Hipertexto). HTML no es un lenguaje de programación ni de máquina, sino un lenguaje de marcado que estructura el contenido.

### Pregunta 2: ¿Cuál es la etiqueta correcta para un enlace en HTML?

- [ ] `<link>`
- [x] **`<a>`**
- [ ] `<href>`

**Respuesta correcta:** `<a>`. El atributo `href` se usa dentro de `<a>` para indicar el destino. `<link>` se emplea para enlazar recursos externos como hojas de estilo.

### Pregunta 3: ¿Cómo defines un encabezado de nivel 1 en HTML?

- [ ] `<head>`
- [ ] `<header>`
- [x] **`<h1>`**

**Respuesta correcta:** `<h1>`. `<head>` es la cabecera técnica del documento y `<header>` es una etiqueta semántica de cabecera visual.

### Pregunta 4: ¿Cuál es la etiqueta correcta para crear una lista no numerada en HTML?

- [x] **`<ul>`**
- [ ] `<ol>`
- [ ] `<li>`

**Respuesta correcta:** `<ul>` (unordered list). `<ol>` crea listas ordenadas y `<li>` define cada elemento dentro de la lista.

### Pregunta 5: ¿Qué atributo de la etiqueta `<img>` se utiliza para especificar la fuente de la imagen?

- [ ] `href`
- [x] **`src`**
- [ ] `link`

**Respuesta correcta:** `src`. `href` se usa en enlaces (`<a>`) y `<link>`.

### Pregunta 6: ¿Cómo defines un comentario en HTML?

- [x] **`<!-- Este es un comentario -->`**
- [ ] `/* Este es un comentario */`
- [ ] `# Este es un comentario`

**Respuesta correcta:** `<!-- Este es un comentario -->`. Los otros dos formatos corresponden a CSS/JavaScript (`/* */`) y a lenguajes como Python o Bash (`#`).

### Pregunta 7: Seleccione los elementos estructurales que hacen parte de HTML5

- [x] **`<header>`**
- [x] **`<nav>`**
- [x] **`<section>`**
- [x] **`<aside>`**
- [x] **`<article>`**
- [x] **`<footer>`**
- [ ] `<a>`
- [ ] `<style>`

**Respuesta correcta:** `<header>`, `<nav>`, `<section>`, `<aside>`, `<article>` y `<footer>`. También `<body>` forma parte de la estructura básica del documento, pero las anteriores son las etiquetas semánticas estructurales introducidas en HTML5. `<a>` es un enlace y `<style>` es para estilos internos.

---

*Fin del documento.*