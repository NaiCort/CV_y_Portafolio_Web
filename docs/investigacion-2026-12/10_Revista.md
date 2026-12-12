# 10 · Revista digital: Rubor, Prisma y Umbral (`/revista`)

7 de diciembre de 2026. Basado en:
- el sitio publicado, visto a 1440 px (entrada, Rubor, Prisma y Umbral) y a 390 px (Rubor y Umbral);
- `FICHA_REVISTA.md`, `FICHA_UMBRAL.md`, `Handbook: research/sitios-por-giro/revista-digital.md`, `Handbook: research/sitios-por-giro/revista-referencias.md` y `SEGUIMIENTO.md`.

## 1. Estado actual

- **Versión:** cerrada en V4.7.21, tras 21 entregas. Es la demo más grande: unas 12,400 líneas.
- **Tres cabeceras en una demo:**
  - **Rubor (moda y celebridades):**
    - noche y rojo;
    - un número al mes de un solo editor;
    - dos números completos para recorrer;
    - dobles páginas.
  - **Prisma (ciencia y tecnología, acceso abierto):**
    - oscuro con ámbar y azul eléctrico;
    - estante de números, investigaciones de varios autores para leer en el sitio o en PDF;
    - búsqueda (Ctrl K), perfil de autor y «Publicar».
  - **Umbral (fotografía, diseño y cultura visual):**
    - rehecha desde cero en V4.7.14 con la dirección «Carteles»;
    - motor de capas: cada dosier empieza en una imagen y la desarma;
    - reflejos de agua en WebGL, con respaldo SVG.
- **Lo común:**
  - cuenta de ejemplo y marcadores;
  - comentarios de ejemplo;
  - **música de fondo apagada por defecto**, con botón visible (WCAG 1.4.2);
  - cintillo legal ficticio;
  - suscripción con cancelación en un paso (LFPC 76 Bis);
  - aviso de privacidad (LFPDPPP 2025).
  - Sin ventanas emergentes ni muros.
- **Pendiente del plan:** solo decidir si lleva «Cotiza un sitio como este».
- **Carga:** `RENDIMIENTO.md` no tiene mediciones de la Revista en V4.10. Habría que medirla.

### Lo que vi hoy

| Punto | Observación |
| --- | --- |
| Entrada `/revista` | Tríptico de portadas a pantalla completa (Rubor en rojo, Prisma con una galaxia, Umbral en blanco y negro), cada una con su nombre y una línea. **Es la mejor entrada de demo del portafolio** |
| Rubor | Retrato en duotono rojo a toda la pantalla, «Baja para hojear», código de barras de portada, botón de sonido. En el teléfono, el retrato llena la pantalla y la cabecera queda mínima |
| Prisma | Estante de números en tarjetas con portada y etiqueta de sección, y la investigación destacada con autores, botones «Leer en el sitio» y «Descargar PDF». Denso y creíble |
| Umbral | Izquierda: cartel oscuro con «ENTRE LÍNEAS» cortando un retrato. Derecha: papel con «UMBRAL» enorme e índice del número. En el teléfono, el cartel arriba y el índice abajo; funciona |
| Barra de demo | «Solicitar un sitio similar» ya está en la barra superior, como en todas las demos |

## 2. Diagnóstico

### Fortalezas

- **El trabajo visual más ambicioso del portafolio:** tres identidades editoriales completas, con WebGL bien acotado (solo en pantalla, con respaldo y quietud con movimiento reducido).
- **Ética y ley bien cuidadas:**
  - audio apagado;
  - cancelación en un paso;
  - personas ficticias con aviso;
  - sin marcas reales.
- **Prisma muestra algo que ninguna otra demo tiene:** lectura larga, autores y PDF.

### Debilidades

1. **No hay medición de carga reciente.** Con WebGL, video o audio y tres identidades, es la demo con más riesgo en un Android de gama baja. La lección de V4.10.5 aplica aquí: medir cada cabecera.
2. **Mantenimiento:**
   - 12,400 líneas en una demo cerrada;
   - si algo común cambia (barra de demo, CSP, React 19.3), es la que más se puede romper;
   - conviene saber qué componentes comparten las tres cabeceras y cuáles se repiten.
3. **La decisión del enlace al cotizador sigue abierta.**
4. **Ningún relato ligado al desplazamiento.** La investigación de referencia (relatos largos tipo «Snow Fall» o The Pudding) es el formato que más luce en revistas digitales, y hoy no está. Umbral lo descartó a propósito («sin scroll intervenido»), pero Prisma podría tener uno sin secuestrar el desplazamiento.

## 3. Referentes del giro

- **Relatos ligados al desplazamiento:**
  - The New York Times, «Snow Fall» (el clásico);
  - The Pudding (explicar datos);
  - NBC News (mapa interactivo premiado).
- **Técnicas catalogadas** por la Guía Europea de Visualización:
  - secuencia de gráficos;
  - transición animada;
  - paneo y zoom;
  - «moviescroller»;
  - mostrar y reproducir.
- **Herramientas comerciales** (Shorthand, Maglr): de pago, no aplican. Lo útil es su catálogo de ejemplos.

## 4. Mejoras propuestas

### 4.1 Decidir el enlace al cotizador (pendiente de Ian)

**Recomendación: sí, pero fuera de la lectura.**
- En la entrada `/revista` (debajo del tríptico) y en Créditos de cada cabecera.
- **Nunca** dentro de un número o una investigación: rompería la ilusión editorial.
- La barra superior ya tiene «Solicitar un sitio similar», así que el bloque solo añade el identificador para el cotizador (`?demo=revista-rubor`, `-prisma`, `-umbral`).

**Por qué sí:**
- medios locales, colectivos culturales y revistas universitarias de Xalapa son clientes posibles;
- la Revista es la demo que mejor los representa.

**Tamaño:** pequeño.

### 4.2 Medir antes de tocar nada (alta)

- `audit:cwv` y `audit:encimados` en la entrada y en cada cabecera, en el teléfono.
- **Umbral con WebGL:**
  - medir también el INP (respuesta al tocar), porque un shader puede bloquear el hilo principal;
  - y probar en el teléfono de Ian.
- **Unlighthouse** (`Handbook: research/medios/herramientas-demos-web.md`, 5) sería útil aquí: la Revista tiene decenas de rutas.

### 4.3 Un relato ligado al desplazamiento en Prisma

- **Qué:** una investigación especial donde una figura (un mapa del cielo, la estructura de una molécula) se queda fija y cambia paso a paso mientras el texto pasa al lado (técnica «secuencia de gráficos»).
- **Cómo:**
  - **sin bibliotecas:** `position: sticky` para la figura e `IntersectionObserver` para cambiar de paso;
  - **más fino:** `animation-timeline: view()` para transiciones entre pasos;
  - **GSAP ScrollTrigger** solo si se quiere fijar con precisión de cuadro (se pregunta antes).
- **Reglas:**
  - no secuestrar el desplazamiento (la velocidad la pone el lector);
  - cada paso también se lee como texto;
  - con movimiento reducido, figuras estáticas una tras otra.
- **Imágenes:** claude-drawing o manim para las figuras (sin costo, instalados). Las cifras, de ejemplo y dichas como tales (la ficha prohíbe cifras inventadas sin aviso).
- **Tamaño:** medio.

### 4.4 Lectura más cómoda (Prisma y los reportajes de Rubor)

| Función | Qué hace | Tamaño |
| --- | --- | --- |
| Progreso de lectura | Barra fina con `animation-timeline: scroll()`, sin JavaScript | Mínimo |
| Tiempo de lectura | «12 min» calculado de las palabras | Mínimo |
| Tamaño de letra | Tres tamaños, recordados en el navegador | Pequeño |
| Compartir una cita | Seleccionar texto y compartir con Web Share (en el teléfono) | Pequeño |
| `content-visibility: auto` | Artículos largos que se dibujan por partes | Mínimo |

### 4.5 Movimiento

**Ya hay:**
- dobles páginas con fundido;
- cabecera que se oscurece;
- números que crecen;
- el agua de Umbral.

**Propuestas:**
- **Rubor:** al pasar de una doble página a otra, transición con View Transitions (la portada del número se convierte en la cabecera de la doble página). La Revista ya usa View Transitions; ampliarlas.
- **Prisma:** el estante de números se reacomoda (FLIP) al filtrar por sección.
- **Umbral:** ya es la más profunda. No añadir: pulir solo lo que la medición marque.
- **SplitText de GSAP** para titulares que entran por palabras en Rubor: **no**. La ficha dice «fundidos de 200 ms», y el efecto se ha visto mucho.

### 4.6 Mantenimiento

- Hacer un inventario de qué se repite entre las tres cabeceras: cabecera, marcadores, comentarios, suscripción, música, créditos.
- Si los tres tienen copias, unificar en componentes comunes con la piel de cada cabecera. Es la técnica de Brío y Taller: estructura común, paleta con variables.
- **Riesgo:** tocar una demo cerrada. Hacerlo solo si una mejora de 4.1 a 4.5 lo pide, con las suites de navegador como red.

## 5. ¿Empezar de cero?

**No** para la Revista. Umbral ya se rehízo desde cero (V4.7.14) y salió bien.

**Alternativa para el portafolio:** el giro «medio local de noticias» no está cubierto.
- Un periódico digital de Xalapa con:
  - última hora;
  - secciones;
  - nota con fotos y video;
  - boletín.
- Es más vendible a clientes reales que una revista de moda, y Prisma ya tiene la base de lectura larga.
- Sería una cuarta cabecera o una demo aparte. Solo si Ian lo quiere.

## 6. Orden sugerido

| # | Trabajo | Tamaño | Costo |
| --- | --- | --- | --- |
| 1 | Decidir el enlace al cotizador (4.1) | Decisión de Ian | Sin costo |
| 2 | Medir las tres cabeceras en el teléfono, con INP en Umbral (4.2) | Pequeño | Sin costo |
| 3 | Lectura cómoda: progreso, tiempo, tamaño de letra y compartir (4.4) | Pequeño | Sin costo |
| 4 | Relato ligado al desplazamiento en Prisma (4.3) | Medio | Sin costo |
| 5 | Transiciones entre dobles páginas (4.5) | Pequeño | Sin costo |
| 6 | Inventario de componentes repetidos (4.6) | Medio | Sin costo |

## Fuentes

- **Relatos ligados al desplazamiento:**
  - [Shorthand: 12 ejemplos de scrollytelling](https://shorthand.com/the-craft/scrollytelling-examples/)
  - [Maglr: mejores ejemplos de scrollytelling](https://www.maglr.com/blog/best-scrollytelling-examples)
  - [Guía Europea de Visualización: variantes de scrollytelling](https://data.europa.eu/apps/data-visualisation-guide/scrollytelling-design-variations)
- **Documentos del repositorio:**
  - `docs/FICHA_REVISTA.md`;
  - `docs/FICHA_UMBRAL.md`;
  - `docs/SEGUIMIENTO.md`.
