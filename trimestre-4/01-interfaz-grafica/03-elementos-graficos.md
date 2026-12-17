# 03-elementos-graficos


**Fecha:** 16 de diciembre de 2026

**Commit:** `5.4.1-4 - docs: ./trimestre-4/01-interfaz-grafica/ upload 03-elementos-graficos.md`


## Tabla de contenido

1. [Estándares HTML, XML y CSS](#1-estándares-html-xml-y-css)
2. [Elementos gráficos iniciales para el diseño](#2-elementos-gráficos-iniciales-para-el-diseño)
3. [Elementos gráficos en la composición](#3-elementos-gráficos-en-la-composición)
4. [Ilustraciones](#4-ilustraciones)
5. [Textos como imágenes](#5-textos-como-imágenes)
6. [Logotipos](#6-logotipos)
7. [Teoría del color](#7-teoría-del-color)
8. [Psicología del color](#8-psicología-del-color)
9. [Actividad de exploración del color](#9-actividad-de-exploración-del-color)
10. [Identidad visual](#10-identidad-visual)
11. [Aplicación de la identidad visual](#11-aplicación-de-la-identidad-visual)
12. [Cualidades de la identidad visual](#12-cualidades-de-la-identidad-visual)
13. [UX/UI, usabilidad, accesibilidad y web semántica](#13-uxui-usabilidad-accesibilidad-y-web-semántica)

---

## 1. Estándares HTML, XML y CSS

Los estándares web definen las reglas comunes para que los documentos y las interfaces puedan interpretarse de forma consistente en navegadores, dispositivos y sistemas.

| Estándar | Nombre completo | Función principal |
|---|---|---|
| HTML | HyperText Markup Language | Define y presenta la estructura de los documentos web. |
| CSS | Cascading Style Sheets | Permite asignar estilos para la representación visual de los documentos. |
| XML | eXtensible Markup Language | Sirve como base para numerosas tecnologías y para el intercambio de información estructurada. |

HTML organiza el contenido mediante etiquetas. CSS controla la presentación: colores, tipografías, tamaños, espaciados, disposición y adaptación a diferentes pantallas. XML no está orientado a la presentación visual, sino a describir y transportar datos estructurados.

---

## 2. Elementos gráficos iniciales para el diseño

Antes de construir una interfaz gráfica es necesario comprender una serie de conceptos que influyen directamente en la calidad visual, funcional y comunicativa del producto.

### Conceptos y características

Los elementos gráficos son componentes visuales que complementan el mensaje de una interfaz. No son decoración aislada: cumplen funciones de identificación, jerarquía, orientación, comunicación y refuerzo de la marca.

### Teoría del color

La teoría del color estudia cómo se combinan los colores, qué relaciones existen entre ellos y qué efectos producen en la percepción. Se aplica en interfaces, logotipos, ilustraciones, botones, fondos, mensajes de estado y sistemas de identidad visual.

### Usabilidad

La usabilidad se refiere a la facilidad con que una persona puede comprender, aprender y utilizar una interfaz para lograr un objetivo. Una interfaz usable debe ser clara, predecible, consistente y eficiente.

### Accesibilidad

La accesibilidad busca que la interfaz pueda ser utilizada por la mayor cantidad posible de personas, incluyendo personas con discapacidades visuales, auditivas, motoras o cognitivas. Implica contraste adecuado, textos alternativos, navegación por teclado, estructura semántica y mensajes comprensibles.

### Framework

Un framework es un conjunto de herramientas, convenciones y componentes que facilitan el desarrollo de interfaces y aplicaciones. Puede aportar estructuras de diseño, componentes reutilizables, estilos base y utilidades para la interacción.

### Front-end

El front-end es la parte de una aplicación que interactúa directamente con el usuario. Se construye principalmente con HTML, CSS y JavaScript, y se encarga de la estructura, la presentación y el comportamiento visual de la interfaz.

### W3C

El World Wide Web Consortium es el organismo que promueve y desarrolla estándares para la web. Sus recomendaciones buscan que los documentos y las aplicaciones funcionen de manera interoperable, accesible y consistente.

### Web semántica

La web semántica se orienta a que el contenido tenga significado explícito y comprensible tanto para personas como para sistemas. En HTML5 se relaciona con el uso de etiquetas semánticas como `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`.

---

## 3. Elementos gráficos en la composición

Los elementos gráficos introducen información visual que complementa el mensaje que se desea transmitir. En muchos casos, esa información visual es tan importante como el contenido textual.

Con el aumento de los anchos de banda y la aparición de algoritmos avanzados de compresión de imágenes, los gráficos se incorporaron cada vez más a la web. En la actualidad es poco común encontrar un sitio que no use recursos gráficos en mayor o menor medida.

Entre los objetos gráficos que pueden usarse en un diseño están:

- Logotipos.
- Banners.
- Iconos.
- Viñetas o bullets.
- Fotografías.
- Ilustraciones.

Cada uno posee características de diseño y capacidades de comunicación propias, y cumple un papel diferente dentro de la composición.

---

## 4. Ilustraciones

### 4.1 Ilustraciones: concepto y producción

La ilustración es uno de los recursos más usados en el diseño clásico. Al no estar sometida a un modelo natural, permite al ilustrador dibujar libremente el motivo que mejor se adapte a la composición.

Para realizar una ilustración destinada a trabajos digitales, como presentaciones, interfaces de aplicaciones o páginas web, existen dos caminos principales:

1. Dibujarla a mano, escanearla y retocarla si es necesario.
2. Empezar el dibujo directamente en un programa gráfico adecuado.

En interfaces web, las ilustraciones pueden acompañar textos, explicar conceptos, reforzar la personalidad de una marca y hacer más comprensible una acción. Casos como Duolingo y Mailchimp muestran cómo una ilustración puede convertirse en parte central de la comunicación visual.

### 4.2 Ilustraciones digitales y técnicas

La ilustración digital evoluciona constantemente. Han surgido numerosas técnicas:

- Ilustración vectorial con colores planos.
- Ilustración vectorial con degradados.
- Ilustraciones en 3D.
- Estilos low poly.
- Renderizado realista.

Gracias a SVG, Scalable Vector Graphics, se pueden incluir en los proyectos elementos vectoriales con peso reducido y escalado perfecto, incluso en pantallas retina.

También es posible animar ilustraciones con CSS, JavaScript o WebGL. Esto permite crear transiciones, movimientos y efectos visuales sin perder la calidad del recurso gráfico.

---

## 5. Textos como imágenes

En las composiciones destinadas a medios digitales, y especialmente en los textos destinados a la web, las familias tipográficas disponibles pueden ser limitadas.

Uno de los principales problemas al incluir textos en trabajos para pantallas de computador es que, al aumentar su tamaño, se producen efectos de escalado indeseados. Uno de los más conocidos es el efecto de dientes de sierra, que puede afectar la calidad del diseño final.

Una forma de solucionar estos problemas es introducir contenidos textuales como imágenes y no como texto normal. De esta manera se pueden aprovechar las ventajas de los gráficos, aunque se debe considerar que el texto dentro de una imagen no es seleccionable, no se indexa igual que el texto HTML y puede afectar la accesibilidad.

También existen textos gráficos en formatos como GIF, que pueden incorporar color, forma y animación, como se observa en logotipos o piezas decorativas.

---

## 6. Logotipos

Un logotipo es un distintivo o emblema formado por letras, abreviaturas, objetos gráficos u otros elementos. Es peculiar de una empresa, marca o producto, y lo representa e identifica de forma unívoca.

Los logotipos no son elementos de diseño estáticos ni fijos. Evolucionan con el tiempo para adaptarse a las tendencias sociales, comerciales, culturales y técnicas de cada época.

Estos cambios deben ser siempre sutiles. Se modifican apenas pequeños elementos del diseño del logotipo, como pequeñas variaciones en las formas o en la tipografía, ya que la personalidad propia de la marca debe mantenerse.

Ejemplos de logotipos y marcas mencionados en el contenido:

- Barbie.
- Amazon.
- NASA.
- I love NY.
- Mercado Libre.

Cada uno muestra cómo un símbolo, una tipografía o una combinación gráfica puede convertirse en un identificador reconocible.

---

## 7. Teoría del color

La teoría del color permite comprender cómo los colores se relacionan entre sí y cómo pueden combinarse de manera armónica.

### Actividad inicial: sensaciones y asociaciones

Se presentan cuatro colores principales:

- Amarillo.
- Azul.
- Verde.
- Rojo.

A partir de ellos se plantean dos preguntas:

1. ¿Qué sensaciones producen los colores?
2. ¿A qué franquicias u organizaciones recuerdan?

La intención es relacionar el color con emociones, marcas, contextos culturales y experiencias previas. Un mismo color puede tener asociaciones distintas según el sector, la cultura y el contexto de uso.

### Colores cálidos y fríos

Por su tonalidad, los colores se clasifican en cálidos o positivos y fríos o negativos.

#### Colores cálidos o positivos

- Dan sensación de mayor proximidad que los fríos, en condiciones iguales de tamaño y luminosidad.
- Aparentan mayor tamaño y volumen.
- Se relacionan con la luz, el Sol, el fuego y el calor.
- Transmiten sensaciones optimistas y alegres.

#### Colores fríos o negativos

- Reúnen características contrarias a las de los cálidos.
- Emiten sensación de lejanía.
- Aparentan menor tamaño en igualdad de circunstancias.
- Son tranquilos, serios, inactivos y solemnes.
- Se relacionan con las sombras, los cielos tormentosos, las nieblas y la lejanía.

---

## 8. Psicología del color

La psicología del color estudia las asociaciones y sensaciones que producen los colores. A continuación se presentan los significados más precisos mencionados en el contenido.

| Color | Significados y asociaciones |
|---|---|
| Amarillo | La luz, el sol, la vida, la acción, el atrevimiento, el poder, el oro. |
| Naranja | El entusiasmo, el interés por las cosas, lo llamativo y excitante, la juventud. |
| Rojo | La sangre, el fuego, el calor, la revolución, la alegría, la acción, la pasión, la precaución y el peligro. |
| Violeta | El dolor, la religiosidad, la dignidad, el sufrimiento, el silencio, la profundidad, la experiencia. |
| Azul | El infinito, la sabiduría, la verdad, el descanso, la seguridad, la grandeza y la tranquilidad. |
| Verde | La primavera, la frescura, la esperanza, la naturaleza, la tranquilidad, la ausencia total de peligro, el equilibrio. |
| Blanco | La afirmación, la unidad, la pureza, la inocencia, la paz, lo absoluto. |
| Gris | La neutralidad. |
| Negro | La negación, el luto, la muerte, el duelo, la tristeza, la pena, la elegancia. |

Estas asociaciones no son absolutas. Dependen del contexto, la cultura, la combinación con otros colores y el tipo de producto o interfaz.

---

## 9. Actividad de exploración del color

Para comprender qué colores combinan entre sí, se propone una actividad de lectura y exploración.

### Lectura

Consultar el documento sobre teoría del color:

- https://colorearte.cl/wp-content/uploads/2017/06/Teoria-del-Color.pdf

### Exploración de herramientas

Revisar y explorar las siguientes herramientas:

- https://color.adobe.com/es/
- https://htmlcolorcodes.com/es/

Estas herramientas permiten experimentar con paletas, combinaciones, códigos de color y armonías cromáticas. Posteriormente se socializan los temas tratados.

---

## 10. Identidad visual

La identidad visual es el conjunto de signos gráficos, colores, formas y palabras que simbolizan una empresa.

Sus funciones principales son:

- Diferenciarse de los competidores.
- Representar la personalidad de la marca.
- Facilitar el reconocimiento y la memorabilidad.
- Mantener coherencia en todos los medios de difusión.

La forma más conocida de identidad visual es el logotipo, aunque también incluye paletas de color, tipografías, iconografía, ilustraciones, patrones y reglas de aplicación.

---

## 11. Aplicación de la identidad visual

La identidad visual debe aplicarse con reglas claras. No se trata solo de colocar un logotipo: también importa el espacio, el fondo, el contraste, la orientación y los efectos permitidos.

### Ejemplo: reglas de uso de Skype

El contenido presenta una serie de recomendaciones y prohibiciones para el uso del logotipo de Skype.

| Regla | Recomendación |
|---|---|
| 01. Espacio alrededor del logotipo | Siempre dejar espacio para que el logotipo respire. Usar fondos blancos o neutros. |
| 02. Si es inevitable usar un color o una foto | Preferir el azul de Skype o usar el logotipo en versión negativa. |
| 03. Alerta roja | No colocar el logotipo sobre colores desagradables o poco adecuados. |
| 04. No es correcto | No usar el logotipo negativo sobre fondos demasiado claros o recargados. |
| 05. No es correcto | No rotar el logotipo. |
| 06. No es correcto | No agregar adornos como sombras, relieves u otros efectos. |

Estas reglas buscan preservar la legibilidad, el contraste y la consistencia de la marca.

### Ejemplo: estándares gráficos de Netflix

El contenido también muestra variantes de aplicación del logotipo de Netflix según el fondo.

#### Fondos claros

| Variante | Aplicación |
|---|---|
| Black & Cream on White | Preferida sobre fondo blanco. |
| Red & Cream on White | Variante roja y crema sobre blanco. |
| Black & White on Cream | Variante negra y blanca sobre crema. |

#### Fondos oscuros

| Variante | Aplicación |
|---|---|
| Red & Cream on Black | Rojo y crema sobre negro. |
| Black & Cream on Red | Preferida sobre fondo rojo. |
| Black & White on Red | Negra y blanca sobre rojo. |

Estos ejemplos muestran que una marca necesita versiones adaptadas a diferentes fondos para mantener contraste y reconocimiento.

---

## 12. Cualidades de la identidad visual

La identidad visual debe cumplir una serie de cualidades para ser efectiva.

### Sencillez y claridad

La identidad visual debe ser identificable y memorizable en un segundo. Mientras más simple y clara sea, más fácil será recordarla y reproducirla en diferentes soportes.

Ejemplos asociados:

- Coca-Cola.
- Apple.
- Spotify.
- Starbucks.

### Diferencia

La identidad visual es única y debe permitir distinguir la empresa de otros competidores del mercado. No se trata de copiar tendencias, sino de construir elementos reconocibles y propios.

### Representatividad

La identidad visual debe remitirse de manera explícita a su sector de actividad o a la personalidad de la marca. Los elementos gráficos deben guardar relación con lo que la organización hace o representa.

### Coherencia

La identidad visual debe ser la misma sobre todos los medios de difusión utilizados. Esto incluye sitio web, redes sociales, aplicaciones, documentos, presentaciones, empaques y publicidad.

---

## 13. UX/UI, usabilidad, accesibilidad y web semántica

### UI

UI, o interfaz de usuario, es la capa visual con la que interactúa la persona. Incluye componentes, colores, tipografías, iconos, botones, formularios, espaciados y disposición de los elementos.

### UX

UX, o experiencia de usuario, es la experiencia global que una persona tiene al usar un producto. Incluye la facilidad de uso, la claridad de la navegación, la accesibilidad, la eficiencia para completar tareas y la satisfacción percibida.

### Relación entre UI y UX

La UI es la parte visible; la UX es la experiencia completa. Una interfaz puede verse atractiva y, aun así, tener una mala experiencia de usuario si no es clara, accesible o eficiente. Por eso el diseño gráfico debe integrarse con usabilidad, accesibilidad, arquitectura de información y estándares web.

### Web semántica y estructura

El uso de etiquetas semánticas en HTML5 permite que el contenido tenga una estructura comprensible. Esto beneficia:

- La accesibilidad.
- El posicionamiento en buscadores.
- El mantenimiento del código.
- La comprensión del contenido por parte de tecnologías de asistencia.
- La interoperabilidad entre sistemas.

La relación entre elementos gráficos, teoría del color, identidad visual, UX/UI y estándares web es fundamental para construir interfaces no solo atractivas, sino también claras, usables, accesibles y coherentes con la marca.