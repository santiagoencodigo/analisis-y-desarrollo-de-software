# changelog.md

**Fecha:** 09 de diciembre de 2024

**Commit:** 5.3.5.1-1 - feat: ./trimestre-3/05-prueba-tecnica/ improve UI/IX and push docs in index.html & create changelog.md

## Tabla de Contenido

1. [Introducción y Problemática](#introducción-y-problemática)
2. [Cambios en el Código y Estructura](#cambios-en-el-código-y-estructura)
3. [Implementación de la Nueva Interfaz (UI/UX)](#implementación-de-la-nueva-interfaz-uiux)
4. [Reporte del Commit](#reporte-del-commit)

## Introducción y Problemática

Al revisar la carpeta `05-prueba-tecnica`, nos encontramos con un problema de contexto. La página de la calculadora funcionaba perfectamente, pero por sí sola no se entendía qué era lo que estábamos viendo ni de dónde había salido ese código. Era solo una herramienta sin explicación.

Para solucionar esto y darle un valor real al proyecto, decidimos aprovechar el `README.md` que ya habíamos creado con todos los apuntes del desarrollo de la prueba técnica. La idea fue transformar ese documento Markdown en una página de documentación completa, para que cualquier persona que entre primero lea el contexto, entienda la lógica de negocio y al final pueda interactuar con la calculadora.

## Cambios en el Código y Estructura

Para no perder el trabajo original y mantener la integridad de la prueba técnica, tomamos la decisión de preservar el archivo original. 

### Preservación de la Calculadora Original
Renombramos el archivo `index.html` original a `calculadora.html` y lo dejamos guardado exactamente en la misma carpeta (`./trimestre-3/05-prueba-tecnica/`). De esta forma, conservamos el código monolítico tal cual se entregó en su momento, sin perder la versión inicial.

### El Botón "Ver Demo Original"
Como queríamos que los usuarios pudieran ver ese código original funcionando, añadimos un botón en la sección Hero (el encabezado principal) llamado "Ver Demo Original". Este botón apunta directamente a `./calculadora.html` y se abre en una nueva pestaña. Así, el usuario puede comparar la versión original con la versión adaptada que hicimos para el sitio.

## Implementación de la Nueva Interfaz (UI/UX)

El nuevo `index.html` es ahora un documento estructurado. Utilizamos el sistema de dos columnas (`bm-layout`) con la tabla de contenido lateral (`bm-toc`) para organizar toda la teoría extraída del `README.md` (enunciado, enfoque, código, uso de IA, reflexiones).

### La Nueva Calculadora
Al final del documento, creamos una nueva sección para la calculadora funcional. En lugar de solo copiar el HTML, reescribimos su CSS embebido para que utilice las variables de nuestro ecosistema (`var(--color-bg-secondary)`, `var(--color-accent)`, etc.). 
Ahora, la calculadora se adapta perfectamente a los temas oscuro y claro del sitio, y se ve integrada de forma nativa con el diseño general, en lugar de parecer un bloque extraño pegado al final.

## Reporte del Commit

Este commit resume las siguientes acciones concretas realizadas en la carpeta `05-prueba-tecnica`:
*   Se documentó todo el proceso de la prueba técnica en el nuevo `index.html` basado en el `README.md`.
*   Se guardó la versión original del código como `calculadora.html`.
*   Se añadió un botón en el Hero para acceder a la demo original.
*   Se construyó una nueva sección de calculadora integrada, adaptada a los colores dinámicos de `templates.css`.
*   Se creó este archivo `changelog.md` para mantener el registro de los cambios.