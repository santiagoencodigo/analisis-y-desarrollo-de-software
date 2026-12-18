# Aprendizaje HTML

**Fecha:** 17 de diciembre de 2026  

**Commit:** `5.4.1-5 - docs: ./trimestre-4/01-interfaz-grafica/02-aprendizaje-html/ upload README.md`

**Resumen:**
Este documento recopila y explica los archivos de práctica desarrollados en la carpeta `02-aprendizaje-html`. Se abordan desde la estructura básica de un documento HTML con comentarios línea por línea, pasando por listas anidadas, tablas, formularios y tipos de `input`, hasta la maquetación con `float` y el posicionamiento fijo con CSS. Los ejercicios `01-delicias-gourmet.html` y `02-cv.html` fueron construidos imitando los PDFs entregados como guía. El objetivo es dejar evidencia del aprendizaje progresivo de HTML y CSS, explicando los fragmentos de código más importantes de cada archivo.

---

## Tabla de contenido

1. [Contexto y organización de la carpeta](#1-contexto-y-organización-de-la-carpeta)
2. [00-index.html: comentarios, estructura semántica y análisis de un sitio real](#2-00-indexhtml-comentarios-estructura-semántica-y-análisis-de-un-sitio-real)
3. [01-delicias-gourmet.html: listas anidadas, definiciones, iframe y details](#3-01-delicias-gourmethmtl-listas-anidadas-definiciones-iframe-y-details)
4. [02-cv.html: tabla con rowspan, enlaces mailto y formulario básico](#4-02-cvhtml-tabla-con-rowspan-enlaces-mailto-y-formulario-básico)
5. [03-tipos-inputs.html: tipos de input en HTML5](#5-03-tipos-inputshtml-tipos-de-input-en-html5)
6. [04-maquetacion.html y 04-maquetacion.css: layout con float](#6-04-maquetacionhtml-y-04-maquetacioncss-layout-con-float)
7. [05-fix.html y 05.fix.css: position fixed, relative y bordes](#7-05-fixhtml-y-05fixcss-position-fixed-relative-y-bordes)
8. [Aprendizajes clave](#8-aprendizajes-clave)

---

## 1. Contexto y organización de la carpeta

La carpeta `02-aprendizaje-html` reúne ejercicios prácticos de HTML y CSS. Cada archivo aborda un tema específico:

| Archivo | Tema principal |
|---|---|
| `00-index.html` | Comentarios línea por línea, etiquetas básicas, tabla y análisis semántico de un sitio real. |
| `01-delicias-gourmet.html` | Listas anidadas, listas de definición, anclas internas, iframe y `details`. |
| `02-cv.html` | Tabla con `rowspan`, imagen, enlaces `mailto` y formulario simple. |
| `03-tipos-inputs.html` | Demostración de todos los tipos de `input` de HTML5. |
| `04-maquetacion.html` + `04-maquetacion.css` | Maquetación con `float`. |
| `05-fix.html` + `05.fix.css` | Posicionamiento fijo y relativo, bordes y columnas centradas. |

Los ejercicios `01-delicias-gourmet.html` y `02-cv.html` fueron desarrollados a partir de PDFs entregados como guía. En esos PDFs se mostraba una estructura HTML que debía imitarse, por lo que el código resultante reproduce su organización de listas, tablas, enlaces y formularios.

---

## 2. 00-index.html: comentarios, estructura semántica y análisis de un sitio real

### 2.1 Comentarios línea por línea

El archivo incluye comentarios que explican cada etiqueta del documento base:

```html
<!-- Define que el HTML es la versión 5 -->
<!DOCTYPE html>

<!-- html determina que el documento es HTML -->
<!-- LANG determina el lenguaje del HTML: ES = Español, EN = Inglés -->
<html lang="es">

<!-- Inicio de HEAD: configuraciones, CSS y META para SEO -->
<head>

    <!-- Permite caracteres especiales como tildes y símbolos -->
    <meta charset="UTF-8">

    <!-- La pantalla cubre todo el dispositivo -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Título que aparece en la pestaña -->
    <title>Santiagoencodigo | Ejercicio 1</title>

</head>
```

Estos comentarios documentan el propósito de `DOCTYPE`, `html`, `lang`, `head`, `meta charset`, `meta viewport` y `title`.

### 2.2 Estructura semántica y estilos

El documento usa `main`, `section`, `nav` y `footer` en lugar de únicamente `div`. Además, incluye estilos internos con variables CSS:

```css
:root {
    --main-background-color: #dbdbdb;
}

html {
    background: var(--main-background-color);
    background-repeat: no-repeat;
    color: rgb(58, 60, 78);
}

body, .tablas {
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    align-items: center;
}

table, th {
    border: 1px solid black;
}
```

### 2.3 Tabla de ejemplo

Se construye una tabla con `tr`, `th` y `td`:

```html
<table>
    <tr>
        <th>Nombre</th>
        <th>Edad</th>
        <th>País</th>
    </tr>
    <tr>
        <td>Santiago</td>
        <td>25</td>
        <td>España</td>
    </tr>
    <tr>
        <td>Esteban</td>
        <td>26</td>
        <td>Argentina</td>
    </tr>
    <tr>
        <td>Cristian</td>
        <td>28</td>
        <td>Mexico</td>
    </tr>
</table>
```

### 2.4 Análisis de Sadies Floral

Al final del archivo se incluye un comentario con la revisión del sitio `https://www.sadiesfloral.com/`. Se identifican anclas, `div`, `nav`, `footer`, imágenes de fondo, títulos y un formulario. La conclusión principal es que el sitio usa mayoritariamente `div` para separar secciones y pocas etiquetas semánticas de HTML5, encontrando principalmente `nav` y `footer`.

---

## 3. 01-delicias-gourmet.html: listas anidadas, definiciones, iframe y details

Este archivo imita la estructura de un PDF entregado como guía. Representa el menú de un restaurante con navegación interna.

### 3.1 Anclas internas

Se definen enlaces que llevan a secciones dentro de la misma página:

```html
<ul>
    <li><a href="#menu">Menú de Restaurante</a></li>
    <li><a href="#platos">Definiciones de Platos</a></li>
    <li><a href="#ubicacion">Ubicación</a></li>
    <li><a href="#contacto">Contacto</a></li>
</ul>
```

Cada sección tiene un `id` que coincide con el `href`:

```html
<h2 id="menu">Menú del Restaurante</h2>
<h2 id="platos">Definiciones de Platos</h2>
<h2 id="ubicacion">Ubicación del Restaurante</h2>
<h2 id="contacto">Contacto</h2>
```

### 3.2 Listas anidadas

El menú usa listas `ul` dentro de otras listas `ul`:

```html
<ul>
    <li>Entradas</li>
    <ul>
        <li>Ensalada César</li>
        <li>Sopa de Tomate</li>
        <li>Pan de Ajo con Queso</li>
        <ul>
            <li>Con Queso Cheddar</li>
            <li>Con Queso Parmesano</li>
        </ul>
    </ul>
</ul>
```

### 3.3 Lista de definiciones

Se usa `dl`, `dt` y `dd` para describir platos:

```html
<dl>
    <dt>Pasta de Pesto</dt>
    <dd>Plato de Pasta italiana con una salsa a base de albahaca, ajo, piñones y queso parmesano</dd>

    <dt>Tiramisú</dt>
    <dd>Postre italiano hecho con capas de bizcocho empapado en café, mascarpone y cacao en polvo.</dd>

    <dt>Filete de Res</dt>
    <dd>Corte de carne de res, cocinado a la parrilla y servido con salsa de la casa.</dd>
</dl>
```

### 3.4 Iframe de Google Maps

La ubicación se muestra con un `iframe`:

```html
<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```

### 3.5 Details y summary

La sección de contacto usa `details` y `summary` para mostrar información desplegable:

```html
<details>
    <summary>Teléfono</summary>
    <p>Llámanos al +34 555 123 456 para hacer una reserva o pedir información.</p>
</details>
```

También se repite el patrón para email y horario.

---

## 4. 02-cv.html: tabla con rowspan, enlaces mailto y formulario básico

Este archivo también fue construido imitando un PDF de hoja de vida.

### 4.1 Tabla con rowspan

La cabecera del CV usa una tabla con una imagen que ocupa cuatro filas:

```html
<table border="1">
    <tr>
        <td rowspan="4">
            <img src="..." alt="Programador - Gif">
        </td>
        <td>
            <h1>Nombre Completo</h1>
        </td>
    </tr>
    <tr>
        <td>Dirección: Calle de Ejemplo 123, con Avenida 123, Bogotá, Colombia</td>
    </tr>
    <tr>
        <td>Teléfono: (123) 456-7890</td>
    </tr>
    <tr>
        <td><a href="mailto:">Email: ejemplo@correo.com</a></td>
    </tr>
</table>
```

`rowspan="4"` hace que la celda de la imagen abarque las cuatro filas siguientes.

### 4.2 Enlaces mailto

Se usa `mailto:` para abrir el cliente de correo:

```html
<a href="mailto:">Email: ejemplo@correo.com</a>
```

### 4.3 Secciones del CV

El documento organiza la información con `h2`, `h3`, `div`, `p` y listas:

```html
<h2>Perfil Profesional</h2>
<p>Descripción breve sobre tu experiencia</p>

<h2>Experiencia Laboral</h2>
<div>
    <h3>Puesto en la Empresa <i>XYZ</i></h3>
    <p>Fecha de inicio - Fecha de Finalización</p>
    <p>Descripción de responsabilidades y logros.</p>
</div>
```

### 4.4 Formulario simple

Al final se incluye un formulario con `label`, `input type="email"` y `button`:

```html
<label for="email">Email:</label>
<input type="email" name="correo" id="correo">
<button>Enviar</button>
```

---

## 5. 03-tipos-inputs.html: tipos de input en HTML5

Este archivo demuestra los principales tipos de `input` dentro de un `form`.

### 5.1 Inputs de texto y datos

```html
<label>Text:</label>
<input type="text" name="texto">

<label>Password:</label>
<input type="password" name="clave">

<label>Email:</label>
<input type="email" name="correo">

<label>Number:</label>
<input type="number" name="numero" min="0" max="100">

<label>Tel:</label>
<input type="tel" name="telefono">

<label>URL:</label>
<input type="url" name="pagina">

<label>Search:</label>
<input type="search" name="busqueda">
```

### 5.2 Inputs de fecha y hora

```html
<label>Date:</label>
<input type="date" name="fecha">

<label>DateTime-Local:</label>
<input type="datetime-local" name="fechahora">

<label>Month:</label>
<input type="month" name="mes">

<label>Week:</label>
<input type="week" name="semana">

<label>Time:</label>
<input type="time" name="hora">
```

### 5.3 Inputs de selección y color

```html
<label>Color:</label>
<input type="color" name="color">

<label>Range:</label>
<input type="range" name="rango" min="0" max="100">

<label>Checkbox:</label>
<input type="checkbox" name="acepto"> Acepto términos

<label>Radio:</label>
<input type="radio" name="genero" value="masculino"> Masculino
<input type="radio" name="genero" value="femenino"> Femenino
```

### 5.4 Inputs de archivo, oculto y botones

```html
<label>File:</label>
<input type="file" name="archivo">

<input type="hidden" name="oculto" value="valorSecreto">

<label>Image:</label>
<input type="image" src="https://via.placeholder.com/100x40" alt="Enviar">

<input type="button" value="Botón Normal">
<input type="submit" value="Enviar">
<input type="reset" value="Restablecer">
```

---

## 6. 04-maquetacion.html y 04-maquetacion.css: layout con float

Este ejercicio muestra una maquetación clásica con `float`.

### 6.1 HTML

```html
<div id="cabecera">
    <h1>Encabezado</h1>
</div>
<div id="columna_izquierda">
    <h1>Columna izquierda</h1>
</div>
<div id="columna_derecha">
    <h1>Columna derecha</h1>
</div>
<div id="pie">
    <h1>pie</h1>
</div>
```

### 6.2 CSS

```css
#cabecera {
    width: 99.5%;
    height: 80px;
    background-color: royalblue;
}

#columna_izquierda {
    float: left;
    width: 30%;
    height: 480px;
    background-color: sandybrown;
}

#columna_derecha {
    float: left;
    width: 69.5%;
    height: 480px;
    background-color: lightgreen;
}

#pie {
    clear: both;
    width: 99.5%;
    height: 80px;
    background-color: violet;
}
```

`float: left` ubica las columnas una al lado de la otra. `clear: both` en el pie evita que el pie suba y se mezcle con las columnas flotantes.

---

## 7. 05-fix.html y 05.fix.css: position fixed, relative y bordes

Este ejercicio introduce posicionamiento fijo y relativo.

### 7.1 HTML

```html
<div id="fijo_izquierda">
    Posicionamiento fijo<br>
    Izquierda
</div>

<div id="columna">
    <div class="azul"></div>
    <div class="verde"></div>
    <div class="azul"></div>
    <div class="verde"></div>
    <!-- ... -->
</div>

<div id="fijo_derecha">
    Posicionamiento fijo<br>
    Derecha
</div>
```

### 7.2 CSS

```css
#fijo_izquierda {
    position: fixed;
    left: 10%;
    top: 50px;
    width: 100px;
    height: 100px;
    border: #663366 5px double;
}

#fijo_derecha {
    position: fixed;
    right: 10%;
    top: 50px;
    width: 100px;
    height: 100px;
    border: #663366 5px double;
}

#columna {
    width: 50%;
    margin: auto;
}

.verde, .azul {
    height: 500px;
    border: #006666 5pc dashed;
    border-width: 0 5px 5px 5px;
    position: relative;
}

.verde {
    background-color: #66CC99;
}

.azul {
    background-color: #6699FF;
}
```

`position: fixed` mantiene los cuadros fijos en la pantalla aunque se haga scroll. `#columna` se centra con `margin: auto`. Los bloques `.verde` y `.azul` usan `position: relative` y bordes `dashed`.

---

## 8. Aprendizajes clave

- La estructura básica de HTML5 requiere `DOCTYPE`, `html`, `head`, `meta charset`, `meta viewport` y `title`.
- Las etiquetas semánticas (`main`, `section`, `nav`, `footer`) aportan significado frente a usar solo `div`.
- Las listas anidadas, las listas de definición (`dl`, `dt`, `dd`) y los `details` permiten organizar contenido complejo.
- Las tablas pueden combinar celdas con `rowspan` y `colspan`.
- Los formularios HTML5 ofrecen muchos tipos de `input` con validación y comportamientos específicos.
- `float` y `clear` permiten maquetar columnas, aunque hoy se usan más Flexbox y Grid.
- `position: fixed` y `position: relative` permiten controlar la ubicación de elementos respecto a la ventana o al flujo normal.
- La imitación de PDFs en HTML ayuda a comprender cómo se traduce una estructura visual a etiquetas y estilos.