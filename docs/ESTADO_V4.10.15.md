# Estado de V4.10.15 · Ladera

8 de diciembre de 2026. Segunda entrega de Ladera en la vuelta de mejoras (DEC-043). Investigación previa: `17_Ladera_segunda_vuelta.md` (carpeta de investigaciones del 7/12/2026). Ian aprobó toda la lista («Todas las de la lista»), incluidos el diagrama de preparación, el sonido opcional y la bolsa en Blender. Rama `claude/ladera-v4.10.15`, desde `main` (`27eb90f`).

**Versión:** el paquete pasa a 4.12.13.

## Construido

### A. Estructura

1. **Encabezado que acompaña al bajar** (DEC-044, `src/hooks/useEncabezadoAlBajar.js`): sticky bajo la barra de demo, con fondo de papel sólido. En el teléfono se esconde al bajar y vuelve al subir; «Pedido» queda siempre a un toque. Su alto se publica en `--l-encabezado` (ResizeObserver) para lo que se pega debajo.
2. **Índice de la carta fijo con *scroll spy*** (`src/hooks/useSeccionVisible.js`, IntersectionObserver): se pega bajo el encabezado, marca la sección visible (`aria-current="location"`) y desliza su propia franja para que el enlace activo se vea.
3. **Navegación del teléfono con borde desvanecido** (*edge fade*, `mask-image`): pista de que la franja se desliza. Fuera la franja vacía sobre la foto principal.
4. **Origen con ritmo:** las fichas alternan el lado del relieve en pantallas anchas.
5. **El enlace de la página actual lleva a su inicio** (pedido de Ian tras la entrega): el logotipo, los cinco enlaces y «Pedido» suben al principio de su página aunque ya estés en ella, también desde un ancla (Origen#el-encino → Origen). React Router no lo trata como cambio de ruta, así que `alInicio` en `CafeApp.jsx` sube a mano: suave, o instantáneo con movimiento reducido, y el foco vuelve al título.
6. **Saltos a una sección desde otra página:** `RoutePosition` de `App.jsx` pasa a `useLayoutEffect`, para que no suba al inicio después del salto al ancla; al llegar de otra página el salto es instantáneo.

### B. Movimiento (siempre con versión reducida)

1. **Vuelo al pedido** (FLIP con la Web Animations API, `components/vuelo.js`): al agregar, una marca del color del lote vuela en arco hasta «Pedido» (480 ms) y el número salta (1 → 1.15 → 1, 200 ms). Si el encabezado estaba escondido, vuelve antes del vuelo.
2. **Transiciones de elemento compartido** (API de View Transitions, `components/fichaCompartida.js`):
   - **En la misma página:** la etiqueta del lote sobre la foto de Inicio crece hasta su ficha corta y regresa al cerrar (`flushSync`).
   - **Entre páginas:** el relieve de «Esta semana en la barra» viaja hasta su ficha en Origen. Se probó `<ViewTransition>` de React 19.3; no formaba pareja porque el ancla y el desplazamiento suave llegaban después de la captura. Se usa `document.startViewTransition` con una espera asíncrona (MutationObserver) hasta que la ficha destino está en pantalla.
3. **Corte del método sincronizado con el temporizador** (*motion design* funcional, `components/CortePreparacion.jsx`): V60, Chemex, prensa y moka en línea fina, como los relieves. Lo que muestra cada segundo sale de un modelo sencillo y a la vista (`curvaPreparacion` en `state/guia.js`): vertido a 8 g/s, el lecho retiene unos 2 g de agua por gramo de café y el resto drena en proporción a lo que queda arriba (más lento en Chemex); en la prensa la capa flota hasta romperla y el émbolo baja en su paso; en la moka el agua sube de la base al depósito y el fuego baja y se apaga. Chorro al verter y café que escurre a la jarra. Las alturas usan `scaleY` (en el cono, la raíz cúbica del volumen) y una transición de 250 ms igual al reloj. Antes de iniciar no hay chorro ni fuego. Con movimiento reducido los niveles cambian sin transición y el goteo queda quieto. La ficha prohíbe tazas como adorno; esto es una guía que se sigue, aprobada por Ian.
4. **Mapa de origen con relieve real** (sección «De dónde viene», `components/MapaOrigen.jsx`) y **relieve real en cada ficha** (`components/ContourMap.jsx`, reescrito):
   - Curvas calculadas una sola vez con numpy y Pillow (marching squares y simplificación de Douglas–Peucker, `scripts/relieves-ladera.py`) desde los mosaicos de elevación abiertos de AWS (formato Terrarium, sin cuenta).
   - Una curva cada 25 m en las fichas, cada 250 m en la región. La curva de la altitud del lote va en su color y pasa por el cuadro de la finca.
   - Un JSON por relieve en `data/relieves/`, cargado aparte (`import.meta.glob`): el código de Ladera no crece por el mapa.
   - Atribución en el mapa y en Créditos: INEGI, SRTM y GMTED2010 (USGS). Los pueblos y el terreno son reales; las fincas, ficticias, y así se dice.
   - Se retira el relieve generativo (`lib/contour.js`).

### C. Imagen

1. **Fotos reales de Xalapa** en lugar de las de Inglaterra e Italia: el tostador del centro (Inicio y La carta), un balcón, una calle con el Cofre de Perote al fondo (Visítanos) y una cortadora de café (Origen). Cinco fotos de Koffermejia en Wikimedia Commons (CC0 y CC BY-SA 4.0), con registro, huella y créditos (`RECURSOS_CAFE.md`).
2. **La bolsa en Blender** para «Tu bolsa para recoger»: render propio, no foto ni imagen generada. Bolsa de pie de papel kraft modelada como superficie paramétrica, con sello, válvula y arrugas; la etiqueta es una textura hecha con Pillow que lleva el relieve real del lote, su curva propia y sus datos. Cycles en la GPU, 128 muestras, sombra de contacto sobre fondo transparente. Una imagen por lote (22 KB a 720 px, 12 KB a 360 px) que cambia al elegir el lote. Scripts: `bolsa-ladera-etiquetas.py`, `bolsa-ladera.blend.py` y `bolsa-ladera-webp.py`. Sin extensiones de Blender.

### D. Carga

1. **Fuentes recortadas** con fontTools (`fontTools.subset` y `varLib.instancer`): solo los caracteres que usa Ladera, sin hinting, y los ejes limitados a lo que usa el CSS. Archivo de 90 a 48 KB y Source Serif 4 de 122 a 74 KB: de 212 a 122 KB entre las dos. Archivos con nombre nuevo (`archivo-ladera.woff2`, `source-serif-4-ladera.woff2`) porque los anteriores se sirven como inmutables. El texto se ve igual (capturas antes y después).

### E. Sonido opcional

Un tono suave en cada paso del temporizador y dos al terminar, hecho con Web Audio (oscilador y envolvente, sin archivos). Apagado de inicio; el botón «Tono en cada paso» (`aria-pressed`) crea el AudioContext con el toque, como piden los navegadores (`components/sonido.js`).

### De paso

- La cantidad de agua del temporizador heredaba el tamaño del reloj y partía «150 g» en el teléfono; ahora tiene su propio tamaño.
- El código de Ladera pasa de 27 a 31 KB comprimido por el corte y el sonido; el presupuesto de carga inicial no cambia (93.4 y 85.6 KB).

## Pendiente

- Prerender de las rutas de las demos: al final de la vuelta (Ian, 8/12/2026).

## Validación

En `VALIDACION_V4.10.15.md`.
