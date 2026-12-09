# Encabezado fijo, diseño y movimiento · lista completa por demo

7 de diciembre de 2026, por la noche.

**Pedido de Ian:**
- el encabezado de Psicólogo (en sus tres temas), Ladera, Brío, Taller, Cotejo y Celosía se queda arriba al bajar, y con él desaparecen los botones para moverse por el sitio;
- corregirlo;
- después, mejorar cada demo, una por una, en estructura, funcionamiento, diseño y animación;
- decidir en cuáles conviene *motion design* complejo;
- revisar también el CV y portafolio.

**Esto es análisis.** No cambié el repositorio. Complementa los documentos 00 a 12 de esta carpeta y no repite lo que ya dicen; cuando algo ya estaba propuesto, lo cito por número.

## Cómo se hizo

- **Código:** revisé la rama `claude/brio-v4.10.10` (paquete 4.12.7). Incluí:
  - las reglas de cada encabezado;
  - los `overflow` de los contenedores (pueden romper `sticky`);
  - los `scroll-margin`;
  - los elementos fijos y sus `z-index`;
  - lo que ya anima cada demo.
- **Medición en Edge con Playwright, contra `vite preview`:**
  - las seis demos, el CV y Patio 12, a 390 y 1440 px;
  - bajando 1 400 px;
  - más capturas de la primera pantalla y de media página.
- **Fichas de identidad:** qué movimiento permite y prohíbe cada una.
- **Web:** soporte actual de:
  - consultas `scroll-state()`;
  - animaciones ligadas al desplazamiento;
  - View Transitions;
  - `<ViewTransition>` de React 19.3;
  - animaciones disparadas por desplazamiento;
  - Rive.

  También guías de usabilidad de encabezados fijos.
- **Skill `motion-design`:** de ella salen los arquetipos de movimiento: duraciones y curvas por personalidad de marca.

## 1. El encabezado: diagnóstico medido

| Demo | Regla actual | Tras bajar 1 400 px (390 y 1440 px) | Fondo propio |
| --- | --- | --- | --- |
| Psicólogo · Sala y Cuaderno | `static` | Desaparece | No (transparente) |
| Psicólogo · Neblina | `absolute`, sobre la foto | Desaparece | No (texto blanco sobre la foto) |
| Ladera | `static` | Desaparece, y con él el botón **Pedido** | No |
| Brío | `static`, dentro de `.b-wrap` | Desaparece, y con él el selector de tema | No |
| Taller | `static` | Desaparece. En el teléfono queda la barra inferior (Llamar, WhatsApp, Agendar), sin menú | No |
| Cotejo | `static` | Desaparece. En el teléfono queda la barra inferior, sin menú | No |
| Celosía | `static` | Desaparece | Sí |
| **Patio 12** | `sticky; top: 44px` | **Se queda** | Sí |
| **Revista** (Rubor, Prisma, Umbral) | `sticky; top: 44px` | Se queda (por código) | Sí |
| **CV** en el teléfono | `sticky; top: 0` | **Se queda** | Sí |

**Causa:** las seis demos nunca tuvieron encabezado fijo. No es una regresión: Patio 12 y la Revista sí lo tienen, y es el patrón que falta copiar.

**Nada lo impide en el código:**
- las raíces usan `overflow-x: clip`, que no rompe `position: sticky`;
- la barra de demo común es `fixed`, de 44 px y `z-index` 60, así que el encabezado va con `top: 44px` debajo de ella.

### Lo que hay que cuidar al arreglarlo

1. **Fondo sólido.**
   - Hoy cinco encabezados son transparentes; fijos, el texto pasaría por debajo.
   - **No puede ser vidrio esmerilado:** la ficha de Ladera prohíbe «vidrio» y la de Celosía «vidrio esmerilado sobre la torre».
   - Fondo del color del tema y una línea abajo.
2. **Altura en el teléfono.**
   - Barra de demo (44 px) más encabezado (64 a 77 px): de 108 a 121 px de 844, es decir del 13 al 14 % de la pantalla.
   - En Taller y Cotejo se suma la barra inferior (unos 56 px): cerca del 20 %.
   - Las guías piden un encabezado fijo pequeño, del orden de una décima de pantalla, y recomiendan en el teléfono el **encabezado parcialmente persistente**: se oculta al bajar y vuelve en cuanto la persona sube.
   - **Propuesta:**
     - en el teléfono, se oculta al bajar y vuelve al subir;
     - en el escritorio, siempre visible.
3. **Anclas.**
   - Los `scroll-margin-top` actuales (56 px en Psicólogo, Brío y Cotejo; 64 px en Ladera) solo cuentan la barra de 44 px.
   - Con el encabezado fijo, los títulos de «Cómo trabajo», «Honorarios», etc. quedarían tapados.
   - Hay que pasarlos a una variable: barra + encabezado + 12 px.
4. **Foco del teclado** (WCAG 2.2, criterio 2.4.11, «foco no tapado»).
   - Al tabular hacia atrás, un encabezado fijo puede tapar el elemento enfocado.
   - Se resuelve con `scroll-padding-top` en `html` mientras la demo está montada (`:root:has(.brio-root)` y equivalentes).
   - Las suites de navegador deben comprobarlo.
5. **Menú del teléfono.**
   - El panel debe medir como máximo `100dvh` menos la barra y el encabezado, con desplazamiento propio.
   - Con el menú abierto, el encabezado no se oculta.
6. **Neblina.**
   - El encabezado va sobre la foto con texto blanco.
   - Fijo, debe pasar de transparente a sólido al terminar la portada.
   - Con `animation-timeline: scroll()`: sin JavaScript, y ya Baseline (Firefox 159 la activó el 27 de octubre).
   - Sin soporte: sólido desde el inicio.
7. **Selectores de tema que aún flotan.**
   - Psicólogo y Taller tienen el botón de paleta abajo a la derecha. En Taller, en el teléfono, se apila sobre la barra inferior.
   - Con el encabezado fijo, conviene meterlos en él, como Brío (DEC-042). Así se unifica el patrón en las tres demos con temas.
8. **Capas.**
   - El encabezado va con `z-index` 50: debajo de la barra de demo (60), del velo de Psicólogo (65), de los avisos (65 y 75) y de las ventanas.
   - Hay que comprobarlo con la auditoría de encimados.
9. **Sin salto de carga.** `sticky` conserva su lugar en el flujo, así que no agrega CLS (`fixed` sí lo haría).

### Solución común propuesta

- **CSS común**, una regla por demo con sus variables:
  - `position: sticky; top: var(--demo-barra, 44px)`;
  - fondo del tema y `z-index: 50`.
- **Utilidad `src/hooks/useEncabezadoAlBajar.js`**, unas 40 líneas y sin dependencias:
  - escucha el desplazamiento de forma pasiva, con `requestAnimationFrame`;
  - pone `data-oculto` cuando la persona baja más de una altura de encabezado;
  - lo quita al subir 8 px, cerca del inicio de la página, con el menú abierto o con el foco dentro del encabezado;
  - solo actúa a 640 px o menos.
- **Movimiento:**
  - `translate: 0 -100%` en 200 ms, `ease-out` al aparecer y `ease-in` al irse;
  - con movimiento reducido, aparece y desaparece sin deslizarse.
- **¿Por qué no solo CSS?**
  - La consulta `@container scroll-state(scrolled: …)` hace esto sin JavaScript desde Chrome 144.
  - Safari la reconoce pero siempre da falso.
  - Firefox no tiene aún las consultas `scroll-state`.
  - Usarla dejaría el comportamiento distinto según el navegador.
- **Escritorio:**
  - siempre visible;
  - al despegarse del inicio, la línea inferior aparece y el alto baja de 76 a 60 px en Psicólogo y Brío, una sola vez y en 200 ms;
  - un centinela con `IntersectionObserver` pone la clase, sin escuchar el desplazamiento.
- **Pruebas** en cada `verify-*.mjs`:
  - escritorio: el encabezado sigue visible tras bajar 1 400 px;
  - teléfono: se oculta al bajar y vuelve al subir;
  - el ancla de una sección queda debajo del encabezado;
  - el foco no queda tapado.
- **Tamaño de la entrega:** pequeño a mediano, porque son seis demos con el mismo patrón.
  - **Propongo hacerlo en una sola entrega común antes de las mejoras demo por demo**, como la entrega común de V4.12.1.
  - Toca Brío, así que debe salir de `main` **después** de integrar la rama de Brío.

## 2. Qué técnica conviene para cada nivel de movimiento

**Lo que ya está disponible en el proyecto**, sin instalar nada y sin costo:

| Técnica | Soporte (diciembre de 2026) | Para qué |
| --- | --- | --- |
| Animaciones ligadas al desplazamiento (`animation-timeline: scroll()` y `view()`) | Baseline: Chrome y Edge 115, Safari 26, Firefox 159 | Revelar, trazar, colorear o girar algo conforme entra en pantalla. Sin JavaScript |
| View Transitions en la misma página | Baseline (Firefox 144 en octubre de 2025) | Cambiar de vista con un elemento compartido que se transforma |
| `<ViewTransition>` de **React 19.3** | Estable desde el 9/9/2026. **El proyecto ya usa 19.3.1** | Lo mismo, declarativo, entre rutas de React Router |
| framer-motion 12 | Ya instalado (llega con `ComercialCTA`) | Física de resortes, `layout` (FLIP), gestos, secuencias |
| three 0.185 | Ya instalado (solo Celosía, diferido) | 3D en tiempo real |
| SVG con `stroke-dashoffset` y CSS | Universal | Trazos, agujas, íconos que se dibujan |
| Blender sin interfaz (skill `blender-headless`) | En esta PC, con la RTX 4060 | Secuencias de cuadros renderizadas: la torre, el sol, la bolsa de Ladera |
| HyperFrames (skill instalada) | En esta PC | Video de *motion graphics*: el reel del portafolio |

**Lo que tendría que instalarse** (se pregunta antes):

| Herramienta | Costo | Cuándo vale |
| --- | --- | --- |
| GSAP 3, con ScrollTrigger, Flip, Draggable, Inertia, SplitText y MorphSVG | Sin costo, incluido el uso comercial, desde la compra de Webflow | Solo donde hay una **secuencia larga coreografiada**: Celosía y, fuera de este pedido, Prisma de la Revista. Su peso se mide con `audit:presupuesto` y va en el bloque diferido de la demo |
| Rive (animación interactiva con máquina de estados) | Motor web MIT, sin costo. El editor tiene plan gratuito; según su página, las exportaciones gratuitas llevan una pantalla de Rive. **Verificarlo antes de usarlo** | Ninguna demo lo necesita hoy: todo lo propuesto se hace con SVG y CSS |
| Animaciones disparadas por desplazamiento (`animation-trigger`) | Anunciadas para Chrome 145; no encontré confirmación de las demás | **Todavía no.** Usar `IntersectionObserver` |

**Personalidad de movimiento por demo** (arquetipos de la skill `motion-design`; cada demo usa uno solo):

| Demo | Arquetipo | Duraciones | Curva | Rebote |
| --- | --- | --- | --- | --- |
| Psicólogo | Premium, calmado | 350 a 600 ms | `cubic-bezier(0.4, 0, 0.2, 1)`; la respiración, senoidal | 0 % |
| Ladera | Premium, cálido | 300 a 500 ms | La misma | 0 % |
| Brío | Enérgico | 100 a 250 ms | `ease-out-expo` | 10 a 20 % solo en los discos |
| Taller | Corporativo y mecánico (Rosales); enérgico contenido (Vértice) | 200 a 400 ms | `cubic-bezier(0.2, 0, 0, 1)` | 0 a 3 % |
| Cotejo | Corporativo | 200 a 300 ms | `cubic-bezier(0.2, 0, 0, 1)` | 0 % |
| Celosía | Premium, cinematográfico | 400 a 900 ms en escenas; 200 a 300 en la interfaz | `cubic-bezier(0.4, 0, 0.2, 1)` | 0 % |
| CV y portafolio | Premium, editorial | 240 a 300 ms (ya en su ficha) | `ease-out` | 0 % |

## 3. ¿En cuáles va el *motion design* complejo?

**Recomendación**, de más a menos. La regla: va donde el movimiento **cuenta algo del negocio** y la ficha lo permite, nunca como adorno.

| # | Demo | Nivel | Pieza principal | Por qué ahí |
| --- | --- | --- | --- | --- |
| 1 | **Celosía** | Alto | La torre como escena: estudio del sol sobre la celosía, paso de la torre al plano del piso, giro con inercia | El sector vende con recorridos y escenas (Paraíso del Urubó). Ya tiene three, renders de Blender y una torre que gira al arrastrar. Su concepto, una celosía que filtra el sol, **es** movimiento |
| 2 | **CV y portafolio** | Alto, pero contenido | Reel de 30 a 45 s de las demos, miniaturas animadas y transición de elemento compartido de la miniatura a la demo | Es donde Ian muestra lo que sabe hacer. El reel sirve además para LinkedIn |
| 3 | **Rosales y Vértice** | Medio-alto | Tablero que «enciende»: autoprueba de testigos y agujas, como al girar la llave | Es su metáfora central (testigos) y ya es la siguiente entrega |
| 4 | **Brío** | Medio | Tipografía cinética con el eje de anchura de Anybody | El arquetipo enérgico lo pide y no cuesta KB |
| 5 | **Ladera** | Medio | Diagrama de preparación animado en «Prepara en casa», sincronizado con el temporizador | Es una herramienta, no un adorno; necesita el visto bueno de Ian por la regla de «tazas como ilustración» |
| 6 | **Cotejo** | Bajo | Microinteracciones con propósito: hoja de cálculo, cifras que cuadran | La ficha prohíbe gráficas que suben y contadores; el giro pide confianza, no espectáculo |
| 7 | **Psicólogo** | Mínimo | Pulir «Respira conmigo» y los temas | La ficha prohíbe parallax y desplazamiento secuestrado; el giro pide calma |

## 4. Lista por demo

**Ampliada en el documento 14** ([Sitios de referencia](14_Sitios_de_referencia.md), §4): qué técnica de qué sitio premiado sirve para cada demo.

**Cómo leer las listas:**
- **E** = estructura y funcionamiento;
- **D** = diseño;
- **A** = animación y movimiento;
- entre paréntesis, el tamaño (pequeño, medio o grande) y, si ya estaba en otro documento, su número.

### 4.1 Psicólogo (Valeria Romero, tres temas)

**Estado:** integrado (V4.10), con la entrega común de V4.12.1 (`.ics`, selector plegado, tarjeta al compartir). Pendiente lo de `04`: primera pantalla en el teléfono y honorarios con contexto.

**E:**
- **E1. Encabezado fijo** en los tres temas (sección 1). En Neblina, transparente sobre la foto y sólido después (pequeño).
- **E2. Sección activa en el menú:** en una página única, el enlace de la sección visible se marca. Se hace con `IntersectionObserver` y `aria-current="location"` (pequeño).
- **E3. Selector de tema dentro del encabezado,** como Brío. Quita el botón flotante que hoy tapa texto en el teléfono (pequeño; `04` 4.2 lo dejó plegado, esto lo termina).
- **E4. Acción principal visible en la primera pantalla del teléfono** (pequeño; `04` 4.1).
- **E5. Honorarios con contexto** (pequeño; `04` 4.4).

**D:**
- **D1.** Con el encabezado fijo, el botón «Agenda una llamada» queda siempre a mano. En el teléfono, dejarlo como único botón relleno del encabezado y pasar el resto al menú.
- **D2. Neblina sin salto** (`04` 4.5).

**A:**
- **A1. Marca de la sección activa:** la línea bajo el enlace se desliza al nuevo, en 240 ms. Con movimiento reducido, cambia sin deslizarse.
- **A2. Neblina:** la foto de bosque gana nitidez al bajar (`04` 4.6, con `view()`).
- **A3. Cuaderno:** el subrayado se traza en los títulos de cada sección al entrar, no solo en el principal (`view()` con `stroke-dashoffset`).
- **A4. «Respira conmigo»:**
  - revisar que la curva sea senoidal (`cubic-bezier(0.37, 0, 0.63, 1)`) y sin rebote;
  - que el texto de inhalar y exhalar cambie en el mismo cuadro que el disco.
- **A5. Cambio de tema:** el velo actual funciona y está aprobado. Una alternativa con `<ViewTransition>` sería un fundido cruzado de toda la página. **No lo recomiendo:** el velo explica el cambio mejor.

**Motion design complejo:** no.

### 4.2 Ladera (café)

**Estado:** entregada en V4.10.9 (paquete 4.12.2). Pendiente el sonido opcional y la bolsa renderizada (decisión de Ian).

**E:**
- **E1. Encabezado fijo con el botón «Pedido (n)» siempre visible.** Es la mejora de conversión más clara de esta lista: hoy, para pagar desde la carta, hay que volver arriba (pequeño).
- **E2. La cinta del día** queda debajo del encabezado fijo, sin repetirse ni encimarse. Comprobarlo con la auditoría de encimados.

**D:**
- **D1.** Fondo crema sólido con la línea actual; nada de vidrio (ficha).

**A:**
- **A1. «Se agregó a tu pedido»:** el producto vuela a la bolsa del encabezado con FLIP y el número da un salto de escala (de 1 a 1.15 y de vuelta, 200 ms). Con movimiento reducido, solo cambia el número.
  - Sin el encabezado fijo esta animación no tendría destino visible; por eso va junto con E1.
- **A2. Pedido listo «sellado»** como ticket, en tinta cereza (`06` 4.3).
- **A3. Diagrama de preparación** en «Prepara en casa». Es la pieza de *motion design* de Ladera:
  - un corte del gotero o de la prensa en SVG, en línea fina como los mapas de relieve;
  - el agua sube y baja según la receta: florecimiento, vertidos, drenado;
  - va sincronizado con el temporizador que ya existe;
  - es una guía que se sigue, no decoración.
  - **Pide el visto bueno de Ian:** la ficha prohíbe «granos o tazas como ilustración decorativa», y esto es un diagrama funcional.
  - Con movimiento reducido, cambian las etiquetas de cada paso y el dibujo queda quieto (medio).

**Motion design complejo:** medio, solo A3.

### 4.3 Brío (gimnasio)

**Estado:** V4.10.10 lista en su rama, a la espera del pull request. Ya tiene:
- disco con CSS;
- barra que se carga;
- discos del mes;
- aforo con `transform`.

**E:**
- **E1. Encabezado fijo** con el selector de tema dentro (ya está ahí).
  - El panel de temas debe abrirse debajo, también con el encabezado fijo.
  - El encabezado necesita una franja a todo lo ancho con fondo, porque hoy vive dentro de `.b-wrap` (pequeño).
- **E2. «Reservar clase»** se queda siempre a mano en el escritorio. En el teléfono, el encabezado se oculta al bajar y vuelve al subir.

**D:**
- **D1. Revisar el disco frente al encabezado fijo:** el disco de la portada es grande y llega hasta arriba. Con el encabezado fijo encima al bajar, comprobar que nada se corte feo.

**A:**
- **A1. Tipografía cinética.** Es la pieza de *motion design* de Brío:
  - «Entrena en las cinco» se estira con el eje de anchura de Anybody (`font-stretch` de 150 a 100 %) conforme la portada sale de pantalla, con `view()` y sin JavaScript.
  - **Riesgo de CLS:** al cambiar el ancho del texto cambia el diseño. Hay que encerrarlo en una caja de tamaño fijo (`contain: layout size`) y medirlo con `audit:cwv` antes de aceptarlo.
  - Con movimiento reducido, quieto (medio).
- **A2. Aforo que rueda:** al actualizarse, la cifra rueda como un odómetro (200 ms) en lugar de saltar.
- **A3. Del horario a la reserva con elemento compartido:** con `<ViewTransition>` de React 19.3, la tarjeta de la clase se convierte en la ventana de reserva. Ya está instalado (medio).
- **A4. Mapa:** al elegir una sucursal, `flyTo` de MapLibre en 800 ms. Revisar si ya lo hace. Con movimiento reducido, salto directo.

**Motion design complejo:** medio (A1 y A3).

### 4.4 Rosales y Vértice (taller)

**Estado:** pendiente; es la **siguiente entrega** (`08`). Tiene la carga en 2.77 s (meta 2.5 s) y la transición entre talleres pendiente.

**E:**
- **E1. Encabezado fijo** y, en el teléfono, oculto al bajar, porque ya está la barra inferior. Así nunca se ven las dos barras más la de demo a la vez (pequeño).
- **E2. Selector de tema dentro del encabezado.** Hoy flota sobre la barra inferior en el teléfono (pequeño).
- **E3. Carga a 2.5 s** (`08` 4.1, obligatorio).
- **E4. «Consulta tu auto» como inspección digital** (`08` 4.3, la mejora con más valor).
- **E5. Mapa compartido y cita** (`08` 4.5 y 4.6).

**D:**
- **D1.** La portada de Rosales ya está bien resuelta: foto real y cálida, botón rojo único. Con el encabezado fijo, el teléfono del taller (228 104 2236) queda siempre visible en el escritorio, que es lo que más se busca.

**A:**
- **A1. El tablero «enciende».** Es la pieza de *motion design* del taller:
  - Al entrar en pantalla la sección «¿Qué luz se encendió?», los testigos hacen la autoprueba de un auto real al girar la llave: todos se encienden juntos y se apagan uno a uno, en 1.2 s, **una sola vez**.
  - En Vértice, además, dos agujas (tacómetro y temperatura) barren de 0 al máximo y vuelven, en SVG.
  - Comunica «sabemos leer tu tablero» sin decirlo.
  - Disparo con `IntersectionObserver`. Con movimiento reducido, nada.
  - Cumple la regla de no moverse solo, porque ocurre una vez al llegar y no se repite (medio).
- **A2. Rosales ↔ Vértice con `<ViewTransition>`:**
  - el logotipo de un taller se transforma en el del otro y el resto se funde;
  - React 19.3 ya está, así que **ya no hace falta subir React** como decía `08` 4.2 (medio).
- **A3. Testigo urgente que parpadea a 1 Hz** dos ciclos y se queda encendido (`08` 4.4).
- **A4. Registro de la orden** («Enviado 10:42 · Visto 10:44 · Aprobado 10:45»): cada paso se marca en orden con 120 ms de escalón al abrir la inspección.

**Motion design complejo:** medio-alto (A1 y A2).

### 4.5 Cotejo (despacho contable)

**Estado:** pendiente, después del taller (`09`).

**E:**
- **E1. Encabezado fijo** con «Tu expediente» y «Cotizar» siempre a mano; en el teléfono, oculto al bajar, por la barra inferior (pequeño).
- **E2.** Actualizar los `scroll-margin-top` de 56 y 96 px.
- **E3. Lista fija,** tasas con vigencia y calendario fiscal (`09` 4.2, 4.3 y 4.6).
- **E4. Calculadoras como hoja de cálculo** (`09` 4.1, nivel 3).

**D:**
- **D1. Cuadrícula de celdas** como fondo (`09` 4.1, nivel 1).
- **D2.** La portada actual ya usa las palomas del libro mayor como textura; es la identidad. No cambiarla.

**A:**
- **A1. Recibo que se recompone con FLIP** al cambiar de régimen: con `layout` de framer-motion, los conceptos que se quedan se deslizan a su lugar y los nuevos entran. Hoy es un fundido de 220 ms (pequeño).
- **A2. Palomas del libro mayor ligadas al desplazamiento,** en lugar de dibujarse al cargar. Así la portada carga quieta y su LCP no compite con la animación.
- **A3. Expediente que se cuadra y resultado que cuenta hasta su cifra** (`09` 4.5).
- **A4. Celda seleccionada** bajo el cursor, solo en escritorio y solo en Calculadoras (`09` 4.1, nivel 2).

**Motion design complejo:** no; microinteracciones con propósito.

### 4.6 Celosía (showroom inmobiliario)

**Estado:** integrada (V4.12.0). Su mejora visual quedó aplazada por Ian (`11`).

**E:**
- **E1. Encabezado fijo** con Torre, Tipos y Avance. Ya tiene fondo, así que es lo más sencillo de las seis (pequeño).
- **E2. Las capas de `11`:**
  - renders nuevos;
  - torre a pantalla completa;
  - carga escalonada del giro;
  - comparar, entorno y `.ics`.

**D:**
- **D1. Torre a pantalla completa** con paneles encima (`11` 4.2). En la captura de hoy, la torre ocupa un tercio del ancho a 1440 px.

**A** (aquí va el *motion design* más fuerte de todo el sitio):
- **A1. Estudio de sol** (nuevo):
  - un control de hora, de 7:00 a 19:00, y la fachada poniente con la luz y la sombra de la celosía a esa hora;
  - 13 cuadros renderizados en Blender (uno por hora) con fundido entre ellos;
  - es el argumento de venta del edificio («celosía que filtra el sol»), hecho visible;
  - lo mueve la persona, no gira solo;
  - **En renders previos, no en 3D en tiempo real:** se ve mejor y no castiga a los teléfonos de gama baja (medio-grande, por los renders).
- **A2. De la torre al plano del piso:** con `<ViewTransition>`, la silueta del piso elegido se expande hasta el plano (`11` 4.2). React 19.3 ya está (medio).
- **A3. Giro con inercia** al soltar el arrastre (`11` 4.2):
  - **sin biblioteca:** unas 30 líneas con `requestAnimationFrame`;
  - **con GSAP:** Draggable e Inertia, solo si además se usa para A4.
- **A4. Entrada cinematográfica** (experimento, **decide Ian**):
  - al llegar, una secuencia corta de cuadros de Blender acerca la cámara desde el aire hasta la fachada, ligada al desplazamiento de la primera pantalla;
  - **Riesgo:** si fija la pantalla mientras corre, es desplazamiento secuestrado. Debe avanzar con la página y nunca bloquearla.
  - **Riesgo de peso:** solo se carga después del primer cuadro de la torre.
- **A5. Día y noche** como fundido de 600 ms entre series de renders (`11` 4.4).

**Motion design complejo:** alto. Es la candidata número 1.

## 5. CV y portafolio

**Estado:** cerrado (v1).
- En el teléfono su encabezado ya es fijo (`top: 0`).
- En el escritorio usa dos columnas: la foto y el índice a la izquierda, y el contenido a la derecha.
- Ya tiene View Transitions al entrar a una demo y el reflector que sigue al cursor.

**E:**
- **E1. Casos de estudio por demo** con cifras medidas (`02` 4.2). Ahora hay buenas: Ladera de 3.9 a 2.4 s, Créditos de Brío de 0.124 a 0.001.
- **E2. Versión en inglés** (`02` 4.5, plan vigente después de V4.11).
- **E3.** Al bajar en el escritorio, comprobar que el índice de la izquierda (Resumen, Proyectos, Experiencia…) se queda fijo, como en la referencia. No lo medí; la captura de hoy no lo confirma.

**D:**
- **D1. Miniaturas animadas en el catálogo** (`02` 4.4):
  - un bucle de 4 a 6 s de cada demo, en WebM sin audio, grabado con Playwright;
  - se reproduce al pasar el cursor o al entrar en pantalla, con la captura actual como póster;
  - con movimiento reducido o ahorro de datos, solo el póster.

**A** (motion design: sí, contenido):
- **A1. Reel de las demos:**
  - de 30 a 45 s, 1920 × 1080 y versión vertical, hecho con HyperFrames (instalado, sin costo);
  - toma pantallas reales de las ocho demos, con cortes a ritmo y los nombres en la tipografía del CV;
  - va en la portada, debajo de Proyectos, sin reproducción automática con sonido;
  - sirve igual para LinkedIn y la portada del canal (grande).
  - Es *motion design* en el sentido estricto, y la forma más directa de enseñarlo.
- **A2. De la miniatura a la demo con elemento compartido:**
  - hoy crece el color desde la miniatura;
  - con `<ViewTransition name>` de React 19.3, la miniatura misma se convierte en la portada de la demo;
  - funciona en Chrome, Edge, Safari 18 y Firefox 144+ porque es dentro de la misma página;
  - sin soporte, el comportamiento actual (medio).
- **A3. Cifras de los casos de estudio:**
  - el antes y el después se dibujan como dos barras al entrar en pantalla (`view()`);
  - **no** contadores que suben solos.

## 6. Orden propuesto (decide Ian)

| Paso | Qué | Tamaño |
| --- | --- | --- |
| 0 | Ian integra Brío (V4.10.10) | Ya listo |
| 1 | **Entrega común «encabezado fijo»** en las seis demos: sección 1, selectores de Psicólogo y Taller dentro del encabezado, `scroll-margin` y `scroll-padding`, y pruebas | Pequeño-mediano |
| 2 | **Rosales y Vértice** (siguiente en el plan): `08` más A1 y A2 de 4.4 | Grande |
| 3 | **Cotejo:** `09` más 4.5 | Grande |
| 4 | Retoques de **Psicólogo, Ladera y Brío:** sección activa, la bolsa del encabezado, tipografía cinética, diagrama de preparación (si Ian lo aprueba) | Mediano |
| 5 | V4.11, cotizador final | Según `03` |
| 6 | **Celosía:** la mejora visual con A1 a A5 | Grande; pide renders |
| 7 | **CV y portafolio:** reel, miniaturas animadas, transición compartida y casos de estudio | Mediano-grande |

Celosía y el CV quedan al final porque dependen de renders y de que las demos estén terminadas: el reel debe mostrar su versión final. Si Ian prefiere ver ya el *motion design* fuerte, el **reel del CV** se puede hacer antes, sin tocar el repositorio, como video aparte.

## 7. Decisiones que necesita Ian

1. **Encabezado en el teléfono:** ¿se oculta al bajar y vuelve al subir (recomendado), o siempre visible?
2. ¿El encabezado fijo va en **una entrega común** antes de seguir con el taller (recomendado), o dentro de cada demo cuando le toque?
3. ¿**Selectores de tema dentro del encabezado** también en Psicólogo y Taller, como en Brío?
4. **Ladera:** ¿se permite el diagrama de preparación animado aunque la ficha prohíba «tazas como ilustración»?
5. **Celosía:** ¿se prueba la entrada cinematográfica (A4)? ¿Y se instala GSAP solo para Celosía? Es sin costo; se pregunta por ser dependencia nueva.
6. **CV:** ¿reel ahora, como video aparte, o al final?

## 8. Lo que no se comprobó

- **El encabezado de la Revista:** el selector de mi prueba no lo encontró en `/revista`, que es una entrada con tres cabeceras. Lo afirmo por el código (`sticky; top: 44px` en las tres), no por medición.
- **El índice izquierdo del CV** en el escritorio (sección 5, E3).
- **Rive:** las condiciones del plan gratuito del editor (pantalla de Rive en las exportaciones) vienen de su página de precios resumida por la búsqueda; no las verifiqué en el editor.
- **Animaciones disparadas por desplazamiento en Chrome 145:** el anuncio es de diciembre de 2025; no encontré la nota de publicación.
- **`scroll-state(scrolled)`:** las fuentes no coinciden en versiones. Por eso propongo JavaScript para todos.
- **Peso de GSAP** en el bloque de Celosía: se mide al instalarlo, no antes.
- **Tipografía cinética de Brío:** el riesgo de CLS es una hipótesis; se mide con `audit:cwv`.
- **Teléfono real:** todo lo medido fue en Edge emulando 390 px.

## Fuentes

- Medición propia con Playwright en Edge contra `vite preview` de la rama `claude/brio-v4.10.10`. Capturas en `C:\Users\inqui\AppData\Local\Temp\claude\s\332959973122\scratchpad\capturas-header\` (temporales).
- Nielsen Norman Group, [Sticky headers](https://www.nngroup.com/articles/sticky-headers/): encabezados parcialmente persistentes en el teléfono.
- Smashing Magazine, [Designing Sticky Menus: UX Guidelines](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/).
- MDN, [Container scroll-state queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_conditional_rules/Container_scroll-state_queries), y Una Kravets, [Directional CSS with scroll-state(scrolled)](https://una.im/scroll-state-scrolled).
- WebKit, [bug 320328](https://bugs.webkit.org/show_bug.cgi?id=320328): `scrolled` se reconoce pero da siempre falso.
- [web-features: container scroll-state queries](https://web-platform-dx.github.io/web-features-explorer/features/container-scroll-state-queries).
- MDN, [Firefox 159 para desarrolladores](https://developer.mozilla.org/en-US/Firefox/Releases/159), y web.dev, [New to the web platform in October](https://web.dev/blog/web-platform-10-2026?hl=en): animaciones ligadas al desplazamiento, Baseline.
- web.dev, [Same-document view transitions are now Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available), y caniuse, [cross-document view transitions](https://caniuse.com/cross-document-view-transitions).
- React, [React 19.3](https://react.dev/blog/2026/09/09/react-19-3): `<ViewTransition>` estable.
- Chrome for Developers, [Scroll-triggered animations](https://developer.chrome.com/blog/scroll-triggered-animations).
- Rive, [runtimes](https://rive.app/docs/runtimes) y [precios](https://rive.app/pricing).
- Skill `motion-design` (LottieFiles, MIT): arquetipos de personalidad y duraciones.
- Skill `gsap-plugins`: licencia de GSAP sin costo desde la compra de Webflow.
