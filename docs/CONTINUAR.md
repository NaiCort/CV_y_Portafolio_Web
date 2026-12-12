# Cómo continuar el proyecto

8 de diciembre de 2026 (V4.12.14). **Pedido de Ian:** revisar todo lo conversado entre el 6 y el 8 de diciembre, registrar lo hecho y lo pendiente, investigar cómo mejorar las demos que faltan con todo lo investigado y las herramientas instaladas, y dejar aquí las instrucciones para continuar. **Las mejoras de las demos van primero**, antes que todo lo demás pendiente (DEC-046).

**Cómo usar este documento:**
- Es la puerta de entrada para una conversación nueva: léelo después de `CLAUDE.md` y `SEGUIMIENTO.md`.
- La sección 2 dice qué sigue, demo por demo, con las técnicas por su nombre.
- La investigación completa está ahora dentro del repositorio, en [`investigacion-2026-12/`](investigacion-2026-12/00_INDICE.md) (21 documentos, del 00 al 20; del 17 en adelante, el recorrido de cada segunda vuelta). Antes estaba solo en la carpeta de Ian. Las capturas (`capturas-16/`, `medidas-12/`) siguen fuera, en `_analisis/Investigacion-mejoras-2026-12-07/`.
- Lo aprendido y las herramientas nuevas, con cómo se usan, quedaron también en el Digital Development Handbook 1.6.0 (`research/medios/herramientas-web-3d.md` y `examples/cv-y-portafolio-web/LESSONS.md`).

**Plantilla para abrir la siguiente conversación:**

```text
Trabajamos en NaiCort/CV_y_Portafolio_Web. Lee CLAUDE.md, docs/SEGUIMIENTO.md y
docs/CONTINUAR.md. Sigue con la siguiente demo de la sección 2 de CONTINUAR.md.
Antes de cambiar nada, relee su documento de investigación y dime qué vas a hacer.
```

## 1. Lo hecho del 6 al 8 de diciembre

### 1.1 En este repositorio

| Versión | Paquete | Qué | Pull request |
| --- | --- | --- | --- |
| V4.12.0 | 4.12.0 | **Celosía**, showroom inmobiliario: torre de Blender que gira al arrastrar, 44 departamentos, recorrido 360° | #96 |
| V4.12.1 | 4.12.1 | Entrega común: tarjetas al compartir, selectores de tema plegados, `.ics` | #97 |
| V4.10.9 | 4.12.2 | **Ladera**, lista fija: Inicio de 3.91 a 2.38 s | #98 |
| V4.12.3 a V4.12.6 | 4.12.3–4.12.6 | React 19.3, Vercel Speed Insights (una sola vez, sin bots, rutas con nombre) y los arreglos pequeños de Unlighthouse e impeccable | #99 a #103 |
| V4.10.10 | 4.12.7 | **Brío**, lista fija: selector en el encabezado, reserva completa, pase con clase, discos del mes | #104 |
| V4.12.8 | 4.12.8 | Notas para retomar Celosía (`MEJORA_CELOSIA.md`) y DEC-043 | #105 |
| V4.10.11 y V4.10.12 | 4.12.9–4.12.10 | **Psicólogo**: encabezado que acompaña (DEC-044), respiración con fuente (DEC-045), cambio de tema en tres tiempos, arco, ilustraciones y fuentes recortadas | #106 y #107 |
| V4.10.13 y V4.10.14 | 4.12.11–4.12.12 | **Patio 12**: comida corrida, fotos que llenan su marco, FLIP, el plato que vuela al pedido | #108 y #109 |
| V4.10.15 | 4.12.13 | **Ladera, segunda vuelta**: encabezado e índice fijos, relieve real, corte del método con tono, bolsa en Blender, fuentes recortadas, y los enlaces del encabezado que vuelven arriba en la misma página | #110 y #111 |
| V4.12.14 | 4.12.14 | Esta guía, la investigación dentro del repositorio y DEC-046 | #112 |
| V4.10.16 | 4.12.15 | **Brío, segunda vuelta**: encabezado que acompaña, tipografía cinética, pase que crece, odómetro, reserva con elemento compartido, imagen divisoria, Anybody recortada | #113 |
| V4.10.17 | 4.12.16 | **Brío, tercera vuelta**: página por sucursal, «¿Qué te trae?», planear la visita, quién es quién, planes para dos, evento, título a la par y disco que se gira a mano | #114 |
| V4.10.18 | 4.12.17 | **Rosales y Vértice, segunda vuelta**: encabezado con el selector, cambio de taller con transición de vista, Saira recortada, inspección digital, mapa base, tablero que se enciende y disco de freno de Blender | #115 y #116 |
| V4.10.19 | 4.12.18 | **Cotejo, segunda vuelta**: encabezado que acompaña, fechas vivas en el expediente, tasas con vigencia, calculadoras como hoja de cálculo, `.ics`, imprimir el previo, Literata recortada y el título sin salto | #117 |
| V4.12.19 | 4.12.19 | **Limpieza del repositorio**: ramas fusionadas borradas, código sin uso fuera, registros de origen a `docs/registros/`, documentos viejos a `docs/historial/` (incluido `PLAN_V4.8.md`; el orden vigente es el de esta guía) | #118 |
| V4.12.20 | 4.12.20 | **Investigación general al Handbook**: once documentos de giro (psicología, despacho, gimnasio, taller, revista, CV) y los catálogos de herramientas (01) y de Blender (15) pasan al Handbook 1.17.0; aquí quedan las fichas y las decisiones de cada demo | #119 |
| V4.10.20 | 4.12.21 | **Cotejo, tercera vuelta**: la portada es una hoja de cálculo con celdas palomeadas desde el principio y celdas que se rellenan al pasar el cursor (la cuadrícula de V4.8.3), sin tocar el texto | Rama `claude/cotejo-v4.10.20`; el pull request lo abre Ian |

`main` está en `f63d389` (investigación al Handbook, #119), publicado en producción. En GitHub solo debe quedar `main`, más la rama de la entrega abierta: Claude borra su rama cuando Ian fusiona el pull request.

**Reparto con el Handbook (V4.12.20):** la investigación general de un giro o de herramientas vive en `NaiCort/Digital-Development-Handbook` (`research/sitios-por-giro/`, `research/medios/`, `modelado-y-animacion-3d/`). Aquí van las fichas, las decisiones y la fuente de cada dato que muestra una demo (DEC-045).

### 1.2 Fuera de este repositorio

- **Herramientas instaladas y probadas en la PC de Ian** (todas sin costo): HyperFrames, Blender 5.3 y 4.5 LTS sin interfaz, whisper-ctranslate2 con GPU, la skill `watch`, Firecrawl, agent-browser, Playwright con Edge, ComfyUI con FLUX.2 klein, Kokoro (voz), Manim, auto-editor, claude-drawing, impeccable, Unlighthouse, fontTools 4.69.1 y las skills de animación (`motion-design`, `animate`, `choreograph`, `fix-layout-shift`, `break-ui` y otras). Detalle y uso en el Handbook 1.6.0.
- **Investigación de mejoras** (documentos 00 a 17, ahora copiados aquí).
- **Digital Development Handbook:** 1.4.0 y 1.5.0 integrados; 1.6.0 con esta revisión, en su rama.
- **Proyectos de contenido (canal de YouTube, fábrica de contenido, canal de pareja):** **pausados por Ian** el 7/12/2026. Están en el Handbook (`research/medios/` y `productions/`). No forman parte de este repositorio.

## 2. Prioridad 1: terminar la vuelta de mejoras (DEC-043 y DEC-046)

Quedan, en este orden: **Revista → Celosía → CV y portafolio** (Brío, entregado en V4.10.16 y V4.10.17; Rosales y Vértice, en V4.10.18; Cotejo, en V4.10.19). Una demo por entrega, cada una en su rama y con su pull request (lo abre Ian).

### 2.1 Receta de cada entrega

Lo que funcionó en Psicólogo, Patio 12 y Ladera:

1. **Leer antes de tocar:** la ficha de la demo (`FICHA_*.md`), su documento de investigación (sección 2.3) y los comunes `investigacion-2026-12/13` (encabezado y movimiento), `14` (sitios de referencia) y `15` (Blender).
2. **Recorrer la demo publicada** a 390 y 1440 px, con movimiento normal y reducido, y anotar lo visto en una tabla (como `17_Ladera_segunda_vuelta.md`). Proponer la lista a Ian **antes** de construir; él elige («todas las de la lista» fue la respuesta en Patio 12 y Ladera).
3. **Medir antes:** `audit:cwv` y Unlighthouse en las rutas de la demo, `audit:encimados`, y `impeccable detect` a 390 y 1280 px.
4. **Encabezado que acompaña (DEC-044)**, si la demo aún no lo tiene:
   - `position: sticky` bajo la barra de demo (44 px), fondo sólido del tema;
   - en el teléfono, oculto al bajar y de vuelta al subir, con `src/hooks/useEncabezadoAlBajar.js`;
   - `scroll-margin-top` y `scroll-padding-top` según la nueva altura;
   - **cada enlace del encabezado lleva al inicio de su página, aunque ya estés en ella** (lección de V4.10.15: React Router no avisa de un clic en la ruta actual). Usar `src/hooks/useAlInicio.js` (hook común desde V4.10.16): `onClick={() => alInicio(href)}` en cada enlace.
5. **Diseño y movimiento** en cada entrega, con el arquetipo de la demo (`13`, sección 2) y las técnicas por su nombre en el `ESTADO`. Siempre con su versión de movimiento reducido.
6. **Datos de salud, dinero, ley o seguridad con fuente** (DEC-045), en la ficha o en un `INVESTIGACION_*.md`.
7. **Fuentes recortadas con fontTools** cuando pesen más de 50 KB (sección 2.2).
8. **Pruebas:** un `tests/v41016-<demo>.test.jsx` con lo nuevo y un `scripts/verify-<demo>-v41016.mjs` con sus escenarios a 390 px (normal y reducido) y 1440 px. Reloj falso de Playwright (`page.clock.install()` y `runFor`) para lo que depende del tiempo.
9. **Medir después** con las mismas herramientas y cerrar con `ESTADO_V*.md`, `VALIDACION_V*.md` (tabla G0 a G7), CHANGELOG, `SEGUIMIENTO.md`, `TRAZABILIDAD.md` y la ficha.
10. **Presupuesto:** la portada va en 93.4 de 94 KB y las demás rutas en 85.6 de 86 KB. **Casi sin margen:** todo lo nuevo va en el trozo diferido de la demo, nunca en el código inicial.

### 2.2 Piezas ya hechas que se reutilizan

| Pieza | Dónde | Para qué |
| --- | --- | --- |
| Encabezado que acompaña | `src/hooks/useEncabezadoAlBajar.js` (Psicólogo, Ladera) | DEC-044 en Brío, Taller, Cotejo y Celosía |
| Volver arriba en la misma ruta | `src/hooks/useAlInicio.js` (Ladera, Brío) | Todos los encabezados |
| Elemento compartido de una lista a una ventana | `reservaCompartida.js` (Brío): `abrirDesde`, `cerrarHacia` y `viajarALaReserva` | Citas del Taller, recibo de Cotejo |
| Cifras que ruedan (odómetro) | `src/giros/gimnasio/components/Odometro.jsx` | Contadores y precios que cambian |
| Sección activa (*scroll spy*) | `src/hooks/useSeccionVisible.js` (IntersectionObserver) | Índices fijos (Ladera, Cotejo, Revista) |
| Elemento compartido entre rutas (View Transitions) | `fichaCompartida.js` (Ladera) y `fotoCompartida.js` (Patio 12): `startViewTransition` con `flushSync` | Taller, Celosía, Revista, CV |
| Reacomodo FLIP con WAAPI | Carta de Patio 12 (V4.10.14) | Recibo de Cotejo, filtros |
| Vuelo al pedido | Patio 12 y Ladera | Cualquier «agregar» |
| Diagrama guiado por datos | `CortePreparacion.jsx` y `curvaPreparacion` (Ladera) | Testigos del Taller, recibo de Cotejo |
| Tono con Web Audio | `src/giros/cafe/components/sonido.js` | Solo donde el sonido es útil y opcional |
| Pantalla encendida | `src/hooks/usePantallaEncendida.js` | Pases y temporizadores |
| Mapa compartido | `src/lib/mapaBase.js` y `estiloMapa.js` | Taller (pendiente) |
| Calendario | `src/lib/ics.js` y `BotonCalendario.jsx` | Citas del Taller, vencimientos de Cotejo |
| Producto en Blender | `scripts/bolsa-ladera*.py` (etiqueta con Pillow, escena, WebP con sombra) | Auto del Taller, renders de Celosía |
| Relieve real | `scripts/relieves-ladera.py` (teselas Terrarium, marching squares, Douglas–Peucker) | Entorno de Celosía |

**Recorte de fuentes** (fontTools, ya instalado en la PC, sin costo; detalle en `RECURSOS_CAFE.md`):

```text
python -m fontTools.subset <fuente>.woff2 --unicodes=<latín del español> --flavor=woff2 --layout-features=kern,liga,clig,calt,ccmp,locale,mark,mkmk,tnum,lnum,pnum,onum --no-hinting --desubroutinize
python -m fontTools.varLib.instancer <recortada> wght=<mín>:<máx> [wdth=…] [opsz=…]
```

El archivo recortado lleva **nombre nuevo**, porque `/assets` y las fuentes se sirven como inmutables. Ganancias ya medidas: Cuaderno de 101 a 56 KB, Ladera de 212 a 122 KB, Anybody de Brío de 55.6 a 34.0 KB con todo el eje de anchura.

**Candidatas hoy** (peso del archivo):

| Demo | Fuente | Peso |
| --- | --- | --- |
| Revista | Newsreader normal e itálica | 132 + 147 KB |
| Revista y Celosía | Archivo con eje de ancho | 90 KB cada una |
| CV | Source Serif 4 | 122 KB |
| Taller | Saira | 99 KB |
| Cotejo | Literata | Recortada en V4.10.19: de 52.5 a 32.6 KB |

### 2.3 Plan por demo

#### Brío, segunda vuelta (`/gimnasio`) · entregada en V4.10.16

**Tercera vuelta, V4.10.17:** lo aprobado del análisis de 20 sitios (`investigacion-2026-12/18_Brio_tercera_vuelta.md`) y los dos pendientes (título a la par y disco que se gira a mano). Detalle en `ESTADO_V4.10.17.md`. Piezas nuevas reutilizables: `viajarCon` (elemento compartido hacia otra página), `lib/giro.js` (giro a mano con inercia) y `PlaneaVisita.jsx` (plan para el calendario sin datos personales).

**Hecho en V4.10.16:** todo lo de abajo salvo la PWA (`ESTADO_V4.10.16.md`). Para D3 se descargó, con permiso de Ian, una foto de Commons más grande: las de Brío medían 960 px o menos.

**Investigación:** `07_Brio.md`, `12` (Brío), `13` §4.3 y `14` §4.3. **Arquetipo:** enérgico, de 100 a 250 ms, `ease-out-expo`, rebote del 10 al 20 % solo en los discos.

**Ya hecho:**
- V4.10.10: lista fija, selector en el encabezado, reserva con cupo, lista de espera y política, pase con la clase, pantalla encendida, vibración, discos del mes, disco con CSS, barra que se carga con el plan;
- V4.12.5: respaldos de Anybody medidos por tramo de anchura; CLS de Clases de 0.27 a 0.001.

**Falta:**
- **Estructura:**
  - E1. Encabezado que acompaña: hoy vive dentro de `.b-wrap` y no es `sticky`; necesita una franja a todo lo ancho con fondo. El panel de temas se abre debajo. En el teléfono, oculto al bajar.
  - E2. «Reservar clase» siempre a la mano en el escritorio.
  - E3. Enlaces del encabezado que vuelven arriba en la misma página.
- **Diseño:**
  - D1. Revisar el disco de la portada bajo el encabezado fijo (que nada se corte feo).
  - D2. **El pase crece de tarjeta a sección** (*card expansion*, referencia Fitonist).
  - D3. Imagen divisoria que pasa de escala 1.2 a 1 al entrar (*scroll-driven scale*, Fenriz), con `animation-timeline: view()`.
- **Movimiento** (nivel medio):
  - A1. **Tipografía cinética** (*kinetic typography*): «Entrena en las cinco» pasa de `font-stretch` 150 % a 100 % conforme la portada sale de pantalla, con `animation-timeline: view()` y sin JavaScript. **Riesgo de CLS:** cambiar el ancho del texto cambia el diseño. Encerrarlo en una caja de tamaño fijo (`contain: layout size`) y medir con `audit:cwv` antes de aceptarlo. Las guías de fuentes variables advierten que animar la anchura en el teléfono cuesta CPU; probarlo a 390 px.
  - A2. **Aforo tipo odómetro** (*rolling digits*, 200 ms) en lugar de saltar.
  - A3. **De la clase a la reserva con elemento compartido** (View Transitions, como `fichaCompartida.js`).
  - A4. Mapa: `flyTo` de MapLibre en 800 ms al elegir sucursal (revisar si ya lo hace); con movimiento reducido, salto directo.
- **Fuentes:** recortar Anybody a los caracteres del español conservando el eje `wdth` completo.
- **Decisión de Ian pendiente:** la versión instalable del pase (PWA con `vite-plugin-pwa`, MIT, dependencia nueva). Si se aprueba, el *service worker* se limita a `/gimnasio/socio`.
- **Blender:** no aporta (la ficha decidió dibujos de línea).
- **Sin comprobar:** pantalla encendida, vibración y giro del disco en un teléfono real.

#### Rosales y Vértice (`/taller`) · entregado en V4.10.18

**Entregado** con la lista del documento 19, que Ian aprobó completa con el disco de freno (`ESTADO_V4.10.18.md`). Las fotos de los hallazgos se descargaron con permiso de Ian. Queda: la carga de 2.5 s (prerender) y probar en un teléfono real. Del plan de abajo no entraron, porque no estaban en la lista aprobada: el auto de baja poligonización con sus zonas y el antes y después «lenticular». Piezas nuevas reutilizables: `registroDe` (registro con hora), el respaldo de fuente por tramos de anchura, y la secuencia de cuadros ligada al desplazamiento con un periodo que da la vuelta (`DiscoFreno.jsx`).

**Plan original:**


**Investigación:** `08_Rosales_Vertice.md`, `12` (Taller), `13` §4.4, `14` §4.4 y `15` §8. **Arquetipo:** mecánico y corporativo en Rosales, enérgico contenido en Vértice; de 200 a 400 ms, `cubic-bezier(0.2, 0, 0, 1)`.

**Medido:** portada en 2.77 s (meta: 2.5 s o menos); sin hallazgos de impeccable.

**Plan:**
- **Estructura:**
  - E1. Encabezado que acompaña; en el teléfono, oculto al bajar, porque ya hay una barra inferior (nunca las tres barras a la vez).
  - E2. Selector de tema dentro del encabezado (hoy flota sobre la barra inferior en el teléfono), como Brío (DEC-042).
  - E3. Carga a 2.5 s: Saira recortada (99 KB) y medir de nuevo. El prerender va al final de la vuelta.
  - E4. **«Consulta tu auto» como inspección digital**, la mejora con más valor: un auto con las zonas revisadas marcadas (verde, ámbar, rojo) y el registro de la orden («Enviado 10:42 · Visto 10:44 · Aprobado 10:45»).
  - E5. Mapa sobre `mapaBase.js` y cita con `.ics`.
- **Movimiento** (nivel medio-alto):
  - A1. **El tablero «enciende»** (*staggered reveal* de una sola vez): al entrar en pantalla «¿Qué luz se encendió?», los testigos se encienden juntos y se apagan uno a uno en 1.2 s; en Vértice, dos agujas SVG barren de 0 al máximo (`stroke-dashoffset` y `rotate`). Disparo con `IntersectionObserver`, una sola vez; con movimiento reducido, nada.
  - A2. **Rosales ↔ Vértice con View Transitions:** el logotipo de un taller se transforma en el otro y el resto se funde. React 19.3 ya está; no hace falta subir nada.
  - A3. Testigo urgente que parpadea a 1 Hz dos ciclos y se queda encendido.
  - A4. Registro de la orden que se marca paso a paso, con 120 ms de escalón (*stagger*).
  - A5. Opcional, con decisión de Ian: una pieza que gira con el desplazamiento (*image sequence scrubbing*, referencia Zirka), por ejemplo un disco de freno de Blender en 60 a 90 cuadros WebP; imagen fija en el teléfono.
- **Imágenes y 3D:**
  - auto de baja poligonización con licencia CC0 (Kenney o Quaternius), renderizado en Blender en vistas fijas (reutilizar el flujo de la bolsa de Ladera) o en three.js diferido;
  - antes y después «lenticular» (fotos apiladas que se funden con el desplazamiento, referencia CarCompany), con la primera foto como respaldo.
- **Legitimidad (DEC-045, seguridad):**
  - los colores de los testigos siguen la convención de ISO 2575: rojo es peligro (detenerse en cuanto sea seguro), ámbar es precaución o falla, y verde o azul es informativo;
  - **sin confirmar:** que todos los autos hagan la autoprueba de focos al dar contacto. No presentarlo como regla; describir la animación como el tablero «al encender», sin afirmar más;
  - cada testigo que se explique cita su fuente en `INVESTIGACION_TALLER.md`.

#### Cotejo (`/despacho`) · entregado en V4.10.19 y V4.10.20

**V4.10.20:** a pedido de Ian, la portada combina el libro mayor con la cuadrícula que seguía al cursor en V4.8.3: celdas palomeadas desde el principio y, con el mouse, celdas cercanas que se rellenan y se borran a los 4 s (`21_Cotejo_portada_celdas.md`, `ESTADO_V4.10.20.md`). Pieza reutilizable: `lib/celdas.js` (cuadrícula que esquiva el texto).

**Entregado** con la lista del documento 20, que Ian aprobó completa con el borde bajo el cursor (`ESTADO_V4.10.19.md`). El CLS de la portada no venía de `ch`, sino de un renglón que cabía con Times y no con Literata. Queda: probar en un teléfono real y en Safari, y actualizar `data/tasas.js` cuando el INEGI publique la UMA de 2027 (la prueba `v41019-cotejo` falla desde el 1 de febrero de 2027). Del plan de abajo no entraron, porque no estaban en la lista aprobada: D3 («Cómo trabajamos» ya iba por pasos, D2 del documento 20), las filas con recorte y el video Manim. Piezas nuevas reutilizables: `ciclo()` (fechas de un ejemplo que salen del día de hoy), `FondoHoja.jsx` (cuadrícula con celda bajo el cursor), `useRecompone` (FLIP de un contenedor) y `formatoMiles`.

**Investigación:** `09_Cotejo.md`, `12` (Cotejo), `13` §4.5 y `14` §4.5. **Arquetipo:** corporativo, de 200 a 300 ms, sin rebote. La ficha prohíbe gráficas que suben y contadores que suben solos.

**Medido:** 99 a 100 publicado; CLS de 0.040 en la portada (el título).

**Plan:**
- **Estructura:**
  - E1. Encabezado que acompaña con «Tu expediente» y «Cotizar»; en el teléfono, oculto al bajar.
  - E2. Ajustar los `scroll-margin-top` de 56 y 96 px. El recibo ya es `sticky` (`top: 24px`): revisar que no choque con el encabezado.
  - E3. Lista fija pendiente, tasas con vigencia y calendario fiscal con la cuenta al día 17 y `.ics`.
  - E4. **Calculadoras como hoja de cálculo** (idea de Ian): celdas, fórmula visible y celda activa.
  - E5. Expediente: buzón tributario, opinión 32-D e imprimir.
- **Diseño:**
  - D1. **Fondo de cuadrícula de celdas** tipo hoja de Excel, con CSS (`background-image` de líneas, sin imagen).
  - D2. Las palomas del libro mayor son la identidad: se quedan.
  - D3. «Cómo trabajamos» en cuatro pasos (referencia EquitiFy) y cifras grandes con unidad pequeña (Webinarist).
- **Movimiento** (microinteracciones con propósito, sin espectáculo):
  - A1. **Recibo que se recompone con FLIP** al cambiar de régimen: los conceptos que se quedan se deslizan, los nuevos entran. Reutilizar el FLIP con WAAPI de Patio 12 (no hace falta framer-motion).
  - A2. Palomas ligadas al desplazamiento (`animation-timeline: view()`) en lugar de dibujarse al cargar, para que la portada cargue quieta.
  - A3. El expediente que se cuadra: la paloma se traza (`stroke-dashoffset`) cuando todo está en orden.
  - A4. Celda seleccionada bajo el cursor, solo en escritorio y solo en Calculadoras.
  - A5. Filas que aparecen con recorte (`clip-path`, referencia Evolveify).
- **Legitimidad (DEC-045, dinero y ley):**
  - la UMA de 117.31 pesos diarios está vigente del 1 de febrero de 2026 al 31 de enero de 2027 (INEGI). **El INEGI publica la de 2027 en enero:** actualizarla entonces;
  - agregar una prueba que falle cuando la fecha pase la vigencia de las tasas, para que nadie olvide actualizarlas;
  - tablas de RESICO, aguinaldo y finiquito: revisar contra la Resolución Miscelánea Fiscal 2027 cuando se publique.
- **Pruebas de estrés:** `break-ui` en las calculadoras (montos enormes, cero, decimales largos).
- **Fuentes:** Literata recortada como en Psicólogo.
- **Para LinkedIn, fuera de la demo:** un video Manim de «cómo se calcula el ISR de un RESICO».

#### Revista (`/revista`: Rubor, Prisma y Umbral)

**Investigación:** `10_Revista.md`, `12` (Revista), `14` §4.7 y `15` §8. **Reglas de Ian:** cada sección es una o dos páginas de revista, nada interrumpe esa lógica, y todas las páginas llevan el detalle de la portada (ver `CLAUDE.md`).

**Medido:** es la demo más lenta: de 80 a 96 en local, hasta 5.42 s en Umbral. El contraste de Rubor ya se revisó (4.95:1 detrás de las etiquetas).

**Plan:**
- **Decisión de Ian primero:** ¿lleva el enlace al cotizador?
- **Carga:**
  - Newsreader normal e itálica (279 KB entre las dos): recortar y cargar la itálica solo donde se usa;
  - medir las tres cabeceras en el teléfono, con INP en Umbral.
- **Estructura:** lectura cómoda (barra de progreso, tiempo de lectura, tamaño de letra y compartir) e inventario de componentes repetidos.
- **Movimiento** (combinación de Joshua's, Interiorglobe y Studio REDD):
  - A1. De la portada de un artículo a su lectura con elemento compartido (View Transitions).
  - A2. Titulares por líneas con máscara (*line reveal*), sin SplitText: el texto se parte en líneas con CSS y JavaScript propio.
  - A3. **Relato ligado al desplazamiento en Prisma** (*scrollytelling*): un reportaje con un pliegue que avanza con la página. Con `animation-timeline` o IntersectionObserver; GSAP solo si Ian lo aprueba (dependencia nueva).
  - A4. Transiciones entre dobles páginas.
  - A5. **Una sola pieza fuerte por número:** fluido para Prisma (referencias Loopsii y Zen Obasi) y jeroglíficos en máscara para Umbral (Ciuslabs).
- **Blender e ilustración (Umbral):** grabado con Crosshatch y animaciones vectoriales con Grease Pencil y Lottie Export (extensiones del grupo B, Ian las instala). Opción de identidad, no necesaria: ilustraciones de claude-drawing (risografía o tinta) en algunos artículos de Prisma.

#### Celosía (`/inmobiliaria`)

**Todo está en [`MEJORA_CELOSIA.md`](MEJORA_CELOSIA.md)**, con `11_Celosia.md`, `13` §4.6, `14` §4.6 y `15`. Es la candidata número 1 al *motion design* fuerte (arquetipo premium y cinematográfico: de 400 a 900 ms en escenas).

Resumen:
- **Estructura:** encabezado que acompaña (hoy es `static`), torre a pantalla completa con paneles encima, carga escalonada del giro, comparar, entorno y `.ics`.
- **Movimiento:**
  - A1. **Estudio de sol:** un control de 7:00 a 19:00 con 13 cuadros de Blender de la fachada poniente y fundido entre ellos;
  - A2. de la torre al plano del piso con View Transitions;
  - A3. giro con inercia al soltar (unas 30 líneas con `requestAnimationFrame`);
  - A4. entrada cinematográfica, decide Ian: nunca bloquea el desplazamiento;
  - A5. día y noche en 600 ms.
- **Comprobar la GPU antes de WebGL** (hallazgo 1 del documento 14): imagen fija si el navegador dibuja por software.
- **Decisiones de Ian:** extensiones de Blender (grupo A ya propuesto, grupo B para Celosía), el servidor MCP oficial de Blender, GSAP y la entrada cinematográfica.
- **Fuentes:** Archivo recortada (90 KB).

#### CV y portafolio (`/`) · al final

**Investigación:** `02_CV_y_Portafolio.md`, `12` (CV), `13` §5 y `14` §4.8. Va al final porque el reel y las miniaturas deben mostrar las demos terminadas.

**Plan:**
- **Estructura:**
  - E1. Casos de estudio por demo con cifras medidas. Ya hay buenas: Ladera de 3.91 a 2.38 s, Clases de Brío con CLS de 0.27 a 0.001, fuentes de Cuaderno de 101 a 56 KB y de Ladera de 212 a 122 KB.
  - E2. Comprobar que el índice izquierdo del escritorio se queda fijo al bajar.
  - E3. `/privacidad`: CLS de 0.089 (la sección principal se mueve); revisarlo con `fix-layout-shift`.
- **Diseño:** miniaturas animadas en el catálogo (bucle WebM de 4 a 6 s sin audio, grabado con Playwright desde la vista previa local; póster fijo con movimiento reducido o ahorro de datos).
- **Movimiento** (alto pero contenido):
  - A1. **Reel de 30 a 45 s** con HyperFrames (1920 × 1080 y vertical), con pantallas reales de las demos. Sirve también para LinkedIn;
  - A2. de la miniatura a la demo con elemento compartido;
  - A3. antes y después de los casos como dos barras que se dibujan al entrar (nunca contadores que suben solos).
- **Fuentes:** Source Serif 4 recortada (122 KB).
- **Después:** versión en inglés y LinkedIn (sección 3).

## 3. Prioridad 2: lo demás pendiente, en orden

1. **Al terminar la vuelta, para todas las demos a la vez** (Ian, 8/12/2026): prerenderizar las rutas de las demos, empezando por `/psicologo`. Se estimó entre 0.3 y 0.6 s menos de LCP; hay que medirlo con Unlighthouse en local y Speed Insights en campo.
2. **V4.11, cotizador final** (`investigacion-2026-12/03_Cotizador.md`):
   - un desplegable explicativo por opción, con una maqueta antes para que Ian apruebe el tono (`impeccable shape`);
   - la pregunta de hospedaje y el dominio del cliente (DEC-030 y DEC-031);
   - el plan de mantenimiento y el correo;
   - el precio de «Recorrido 360° / showroom» (DEC-037);
   - los precios vigentes, confirmados (referencia de Fiverr en el documento 14 §7: US$280 por una página con three.js, US$650 por cuatro y US$1,500 por seis con CMS);
   - `break-ui` con nombres larguísimos, cero páginas o todo marcado.
3. **Después de V4.11:** versión en inglés, LinkedIn (casos de estudio en video con HyperFrames o Manim, con o sin voz Kokoro marcada como sintética; decide Ian) y `npm audit`.
4. **En un teléfono real:**
   - Brío: pantalla encendida, vibración y giro del disco;
   - Ladera: el tono de «Prepara en casa» y la pantalla encendida;
   - un enlace de demo en WhatsApp o en el inspector de publicaciones de LinkedIn (tarjetas de V4.12.1).
5. **Ian, cuando pueda:**
   - instalar el grupo A de extensiones de Blender y decidir sobre el servidor MCP oficial (`MEJORA_CELOSIA.md`, 3.3 y 3.4);
   - decidir la PWA de Brío, GSAP para Celosía, la entrada cinematográfica de Celosía, el momento del reel del CV y el enlace al cotizador en la Revista;
   - archivar o borrar `NaiCort/Digital-Development-Handbook-Claude`;
   - revisar el apartado Firewall del proyecto en Vercel (un desafío anti-bots apareció al medir el 7/12) y, cada semana, las cinco rutas más lentas en Speed Insights.
6. **Al final de todo:**
   - domicilio y revisión legal del aviso de privacidad;
   - Vercel Pro antes de recibir solicitudes reales.

## 4. Lo que no se comprobó

- **Las mejoras propuestas en la sección 2 no están construidas.** Las ganancias de carga son estimaciones hasta medirlas.
- **La tipografía cinética de Brío:** medida en V4.10.16 (CLS 0.004, igual que `main`), solo en Edge; falta Safari y un teléfono real.
- **La autoprueba de focos del tablero** como comportamiento de todos los autos.
- **La RMF 2027 y la UMA 2027:** aún no se publican.
- **Speed Insights:** el script carga en el sitio publicado, pero no se revisaron cifras del panel.
- **Teléfono real:** todo lo medido fue en Edge emulando 390 px.

## Fuentes

- **Investigación:** [`investigacion-2026-12/`](investigacion-2026-12/00_INDICE.md), documentos 00 a 17.
- **Testigos del tablero:**
  - [ISO 2575:2021, símbolos de controles, indicadores y testigos](https://www.iso.org/standard/68409.html);
  - [National Highways: testigos del tablero](https://nationalhighways.co.uk/road-safety/dashboard-warning-lights/);
  - [RAC: testigos rojos, ámbar y verdes](https://www.rac.co.uk/drive/advice/know-how/car-dashboard-warning-lights-meaning/).
- **Fuentes variables y CLS:**
  - [MDN: `font-stretch`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-stretch);
  - [web.dev: CSS for Web Vitals](https://web.dev/articles/css-web-vitals);
  - [Guía de animación de fuentes variables](https://camoa.github.io/dev-guides/css/css-craft/variable-font-animation/).
- **UMA:** valor y vigencia citados en `src/giros/despacho/lib/calculos.js` (INEGI).
