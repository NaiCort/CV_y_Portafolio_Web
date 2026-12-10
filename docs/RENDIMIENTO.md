# Rendimiento: presupuesto y mediciones

Regla GEN-011 y puerta G6 del Digital Development Handbook (adopción en `HANDBOOK.md`). Actualizado el 7/12/2026, en V4.10.9 (Ladera).

## Presupuesto

### Compilación

`npm run audit:presupuesto` mide sobre `dist/`, con gzip, lo que descarga el navegador. Corre en CI después de compilar y falla si algo se pasa.

Desde V4.10.6 la portada y las demás rutas se miden aparte. El CV se carga aparte y solo la portada lo precarga.

| Medida | Qué incluye | Presupuesto | V4.10.5 | V4.10.6 |
| --- | --- | --- | --- | --- |
| JavaScript inicial, portada | El script de entrada, sus precargas y el código del CV que precarga `dist/index.html` | 94 KB | 100.4 KB | 83.9 KB |
| JavaScript inicial, demás rutas | El script de entrada y sus precargas (`dist/app.html`), antes del código propio de cada demo | 86 KB | 100.4 KB | 76.2 KB |
| CSS inicial, portada | Hojas que enlaza `dist/index.html`, con la del CV | 12 KB | 8.8 KB | 8.9 KB |
| CSS inicial, demás rutas | Hojas que enlaza `dist/app.html` | 8 KB | 8.8 KB | 5.4 KB |
| Trozo de ruta más pesado | El código propio de una demo o del cotizador, sin el motor del mapa (MapLibre), que solo baja al acercarse a un mapa | 70 KB | 61.0 KB (Revista) | 61.0 KB (Revista) |

**Visor 360° (desde V4.12.0, DEC-035):** Photo Sphere Viewer, su plugin de marcadores y three (JavaScript y CSS del trozo `visor360`) bajan solo al abrir el recorrido de Celosía. Se miden aparte, como el mapa, con un presupuesto de 185 KB. En V4.12.0 midieron 170.5 KB. Las demás cifras no cambiaron: 84.6 y 76.8 KB de JavaScript inicial.

**V4.12.1 (entrega común):** el pliegue del selector de tema y la utilidad `.ics` suben el JavaScript inicial de las demás rutas a 76.9 KB (+0.1 KB); la portada sigue en 84.6 KB. Las imágenes de las tarjetas al compartir (`public/compartir/`, de 63 a 123 KB) solo las piden las redes sociales: ninguna página las descarga.

**V4.10.9 (Ladera):** el JavaScript inicial queda en 84.9 KB en la portada y 77.1 KB en las demás rutas (+0.2 KB por las precargas de Ladera en `src/rutasDemo.js`). El código propio de Ladera pesa 24.6 KB de JavaScript y 6.7 KB de CSS con gzip, con la comparación de lotes y la bolsa para recoger dentro.

**V4.10.16 (Brío):** el código propio de Brío pasa de 39.4 a 40.1 KB de JavaScript y de 11.3 a 11.9 KB de CSS con gzip, en el trozo diferido; el JavaScript inicial no cambia (93.4 y 85.6 KB). Anybody baja de 55.6 a 34.0 KB. En el laboratorio, `main` y la rama medidos intercalados cuatro veces dan la misma carga: mediana de 2.25 s en la portada, 2.20 s en Planes y 2.16 a 2.18 s en Clases, con el mismo CLS. Con la CPU cuatro veces más lenta a 390 px, desplazarse sobre la tipografía cinética no deja cuadros largos (máximo 10.3 ms, como `main`).

**V4.10.17 (Brío):** el código propio de Brío pasa de 40.1 a 47.3 KB de JavaScript y de 12.0 a 13.6 KB de CSS con gzip (`main` medido igual: 41 113 y 12 285 bytes; la rama, 48 435 y 13 956), en el trozo diferido; el JavaScript inicial no cambia (93.4 y 85.6 KB). Lo nuevo son la página de sucursal, el planeador, el selector de objetivo, el evento y el giro a mano. En el laboratorio, `main` y la rama intercalados tres veces miden igual: mediana de 2.56 y 2.61 s en la portada, con el mismo CLS; la página de sucursal, de 2.45 a 2.47 s con CLS 0.002.

**V4.10.18 (Rosales y Vértice):**

- **Peso:** el código propio del Taller pasa de 31.9 a 33.9 KB de JavaScript y de 7.5 a 9.0 KB de CSS con gzip, en el trozo diferido. El JavaScript inicial sube 0.2 KB por la precarga de la foto (93.5 y 85.8 KB).
- **Saira:** baja de 98.9 a 37.1 KB.
- **El disco de freno** (60 cuadros, 394 KB) solo baja en pantallas de 900 px o más, al acercarse a «Precios desde».
- **Carga en el laboratorio,** `main` y la rama intercalados tres veces:
  - Vértice: mediana de 2.75 s en `main` y 2.59 s en la rama;
  - Rosales: igual, unos 2.6 s;
  - el salto de 0.036 de Rosales baja a 0.002 en los dos temas.
- **Meta de 2.5 s:** sigue sin alcanzarse; depende del prerender.
- **Trozo de MapLibre:** se llama ahora «mapaBase-», y el presupuesto lo excluye por ese nombre.

**Por qué estas cifras:** son lo medido con unos 10 KB de margen en JavaScript y unos 3 KB en CSS. Así, cualquier crecimiento se nota y se decide a propósito. En V4.10.6 bajaron con el paquete común (DEC-021).

### Laboratorio

`npm run audit:cwv -- /ruta`, sobre `vite preview`, simula un teléfono de 390 px con red 4G lenta y CPU 4 veces más lenta.

Para medir un tema o variante, se fija antes de cargar con `DEMO_STORAGE="clave=valor"`. Por ejemplo:

```bash
DEMO_STORAGE=demo-psicologo-theme=neblina npm run audit:cwv -- /psicologo
```

| Medida | Meta |
| --- | --- |
| LCP (carga del elemento principal) | 2.5 s o menos |
| CLS (desplazamiento de contenido) | 0.1 o menos |

Es una medición de laboratorio, no de visitantes reales. Desde V4.12.3, Vercel Speed Insights da los datos de visitantes reales en el panel de Vercel, cuando Ian lo active (DEC-040, `/privacidad`).

## React 19.3 (V4.12.3)

Misma compilación, cambiando solo React: el JavaScript inicial pasa de 84.9 a 93.3 KB en la portada (límite 94) y de 77.1 a 85.5 KB en las demás rutas (límite 86). Ningún código usa todavía `<ViewTransition>`. Si React 19.3 se queda, lo siguiente que entre al código inicial tendrá que compensarse, por ejemplo con `motion` y `LazyMotion` en lugar de `framer-motion` (investigación del 7/12/2026).

## Segunda opinión con Unlighthouse (7/12/2026)

Unlighthouse 0.20.0 corre Lighthouse en todas las rutas que encuentra. Corrió fuera del repositorio, contra la vista previa de Ladera, con Edge, teléfono y la red lenta simulada de Lighthouse. Esa simulación es más dura que `audit:cwv`, así que sus tiempos no se comparan con la tabla de arriba.

| Ruta | Rendimiento | LCP | CLS |
| --- | --- | --- | --- |
| `/` | 96 | 2.7 s | 0 |
| `/cafe` | 87 | 4.1 s | 0.002 |
| `/cotizador` | 96 | 2.8 s | 0.037 |
| `/despacho` | 93 | 3.0 s | 0.040 |
| `/gimnasio` | 97 | 2.5 s | 0.064 |
| `/inmobiliaria` | 98 | 2.3 s | 0.001 |
| `/privacidad` | 93 | 2.9 s | 0.091 |
| `/psicologo` | 95 | 2.9 s | 0 |
| `/restaurante` | 87 | 4.1 s | 0 |
| `/revista` | 85 | 4.3 s | 0.001 |
| `/taller` | 89 | 3.8 s | 0 |

- Accesibilidad, buenas prácticas y SEO: 100 en las 11 rutas.
- Solo encontró las rutas de entrada de cada demo; las internas (`/cafe/origen` y demás) no aparecen en los enlaces que sigue.
- **Para revisar:** `/privacidad` mueve su sección principal (CLS 0.091, cerca del límite de 0.1) y `/gimnasio` el disco de la portada (0.062). `audit:cwv` no los había medido así; conviene confirmarlo con Speed Insights antes de tocar nada.

## Mediciones de V4.10.13

Cuatro corridas alternadas de `scripts/cwv.mjs` contra V4.10.12, cada versión servida en su propio puerto.

| Página | V4.10.12 (mediana) | V4.10.13 (mediana) | CLS | Elemento principal |
| --- | --- | --- | --- | --- |
| `/restaurante` | 2.42 s (2.41 a 2.43) | 2.455 s (2.45 a 2.47) | 0.000 | Foto de la pasta |
| `/restaurante/carta` | 2.08 s (2.06 a 2.10) | 2.06 s (2.05 a 2.11) | 0.000 | Título |

En Inicio, V4.10.13 salió entre 0.02 y 0.06 s más lenta en las cuatro corridas: la portada compacta del teléfono no cambia lo que se descarga, así que la diferencia está dentro del ruido de la máquina. En la Carta no hay diferencia. El código inicial no cambió (93.4 y 85.6 KB). `content-visibility: auto` en los grupos de la carta no cambia la carga medida, porque el elemento principal es el título; ayuda al bajar por la página en un teléfono lento, que no se midió.

## Mediciones de V4.10.12

Psicólogo, sobre Edge, una medición por tema tras la primera parte (no toca la portada): Sala con luz 2.57 s, Neblina 2.35 s y Cuaderno 2.55 s, con CLS 0.000, 0.053 y 0.000, dentro de lo medido en V4.10.11.

**Segunda parte** (retrato 4:3 en Sala, grano, gradación, dibujos de Cuaderno). Se midió con la máquina en una hora lenta, alternando con la compilación de la primera parte. Siete corridas por tema:

| Tema | Primera parte (mediana) | Segunda parte (mediana) | CLS |
| --- | --- | --- | --- |
| Sala con luz | 2.70 s (2.58 a 3.18) | 2.84 s (2.65 a 3.04) | 0.000 |
| Cuaderno | 2.94 s (2.80 a 3.29) | 3.00 s (2.81 a 3.37) | 0.000 |
| Neblina (3 corridas) | 2.76 s | 2.69 s | 0.053 |

- Las diferencias quedan dentro del ruido: cada lado gana en unas corridas y pierde en otras.
- Para descartar el grano y la gradación de Sala, se midió una variante sin ellos. Salió más lenta en las cuatro corridas (2.85 a 3.05 s contra 2.63 a 2.93 s), así que no son la causa y se quedan.
- **Tercera parte** (arco de Sala, ilustraciones y fuentes de Cuaderno recortadas con `fonttools`): cuatro corridas alternadas contra la segunda parte, en una hora rápida de la máquina.

  | Tema | Segunda parte (mediana) | Tercera parte (mediana) | CLS |
  | --- | --- | --- | --- |
  | Sala con luz | 2.12 s (2.11 a 2.13) | 2.13 s (2.12 a 2.48) | 0.000 |
  | Cuaderno | 2.36 s (2.35 a 2.39) | 2.35 s (2.33 a 2.37) | 0.000 |
  | Neblina | 2.36 s (2.28 a 2.39) | 2.34 s (2.32 a 2.38) | 0.053 |

  - Las fuentes de Cuaderno bajan de 101 KB a 56 KB, pero la portada casi no cambia: la marca el retrato. Se gana descarga, no tiempo de portada.
  - El arco anima `border-radius` y `scale` con el desplazamiento, solo en la foto de la portada y solo en los primeros 60vh: repinta esa foto mientras se baja.
- El CSS de la demo sube 4.2 KB sin comprimir (grano y ondas en línea) y su JavaScript 2.9 KB (los dibujos). Ninguno entra en el código inicial. El velo nuevo anima `clip-path`, `opacity`, `transform` y, en Neblina, `mask-position` (repinta durante 450 ms solo al cambiar de tema).

## Mediciones de V4.10.11

Psicólogo, sobre Edge, en sus tres temas. Cuatro mediciones por tema, alternando la rama con una compilación de V4.12.8 (la base, sin esta entrega) en la misma máquina y la misma hora.

| Tema de `/psicologo` | V4.12.8 | V4.10.11 | CLS (V4.12.8 → V4.10.11) |
| --- | --- | --- | --- |
| Sala con luz | 2.10 a 2.63 s | 2.09 a 2.72 s | 0.000 → 0.000 |
| Neblina | 2.32 a 2.36 s | 2.32 a 2.78 s (tres de cuatro en 2.35 s o menos) | 0.053 → 0.053 |
| Cuaderno | 2.69 a 3.12 s | 2.70 a 3.21 s | 0.035 → 0.033 (0.000 con la precarga de fuentes, abajo) |

- **El encabezado que acompaña no agrega saltos:** es `sticky` desde el primer cuadro y en Neblina se superpone a la foto con un margen negativo fijo en el CSS, así que la página no se recoloca al bajar.
- **Neblina sigue en 0.053,** como en V4.10.5: el salto no es del encabezado.
- **Las dos versiones varían igual** (hasta 0.6 s entre corridas): la diferencia es ruido de medición.
- **Cuaderno, revisado:**
  - **No es un retroceso.** V4.10.5 compilada y medida hoy, alternando con esta rama sobre Edge, da lo mismo: 2.87 a 3.44 s contra 2.85 a 3.54 s. Los 1.89 a 2.00 s de V4.10.5 se midieron con el Chromium de Playwright; desde V4.12.0 se mide con Edge. Por eso las comparaciones valen solo entre compilaciones medidas juntas.
  - **Cómo se comprobó:** `vite preview --outDir` sirve cada compilación en su puerto y las corridas se alternan. Con la configuración de hoy, una compilación vieja sirve la portada prerenderizada del CV en `/psicologo` (no tiene `dist/compartir/psicologo.html`); hay que copiarle `app.html` ahí o la medición es del CV (daba 1.25 s).
  - **Lo que marca el tiempo:** el retrato está descargado hacia 2.1 s, pero el navegador lo registra como elemento principal en el cuadro en que llegan Literata y Caveat (100 KB entre las dos, pedidas por el CSS hacia 1.8 a 2.1 s). Sin las fuentes, la portada termina hacia 2.3 s con el párrafo de entrada.
  - **No ayudó:** quitar el gesto de la polaroid (y el de la foto de Sala) y decodificar la foto sin `async`. Una precarga agregada desde la prueba no cuenta: el navegador la descarta.
  - **Se aplicó la precarga de las dos fuentes** al entrar con Cuaderno (`fuentes` en `portadas.js`). Cuatro corridas alternadas, más tarde y con la máquina más lenta: 2.92 a 3.09 s sin ella y 2.75 a 3.02 s con ella (menor en las cuatro); CLS de 0.033 a 0.000, porque las fuentes llegan antes del primer dibujo. Sala y Neblina no cambian.
  - **Queda como opción:** aligerar Caveat (48 KB) y Literata (52 KB) a los caracteres que usa la demo, con `fonttools`. No está instalado. *(Hecho en V4.10.12: 56 KB entre las dos.)*
- **Encimados:** 0 casos en los tres temas.

## Mediciones de V4.10.10

Brío, sobre Edge, en sus once rutas y en los dos temas (`DEMO_STORAGE=brio-tema-v1=distrito` para Distrito, que nunca se había medido). Una medición por ruta y tema; la portada, tres más por lado contra `main`.

- **Todas en la meta:** de 2.00 a 2.56 s, CLS de 0.004 o menos. Los dos temas cargan igual: la paleta no cambia lo que se descarga.
- **Portada:** 2.44 a 2.55 s en la rama y 2.46 a 2.59 s en `main`. El elemento principal es el texto curvo del disco. Quitar framer-motion de Brío ahorra 1.8 KB comprimidos en su código; la biblioteca sigue llegando con `ComercialCTA`.
- **Créditos:** de 0.124 a 0.001. La foto de cada crédito medía 160 px al cargar y el flex la encogía a 100 px al llegar; ahora no se encoge.
- **El salto de 0.064 que marcó Unlighthouse en el disco** ya había bajado a 0.005 en V4.12.5 con los respaldos medidos; el giro con CSS no agrega saltos (`rotate` no mueve la página).

## Mediciones de V4.10.9

Ladera, sobre Edge. «Antes» es una medición al empezar la entrega; «después», tres tandas de las siete rutas y cuatro mediciones sueltas de Inicio.

| Página | Antes | Después | CLS antes | CLS después | Elemento principal |
| --- | --- | --- | --- | --- | --- |
| `/cafe` | 3.91 s | 2.33 a 2.59 s (mediana 2.38) | 0.021 | 0.003 | Foto del local |
| `/cafe/carta` | 1.88 s | 1.95 a 2.01 s | sin dato | 0.001 | Foto |
| `/cafe/origen` | 1.82 s | 2.03 a 2.18 s | sin dato | 0.001 | Párrafo de entrada |
| `/cafe/prepara` | 2.05 s | 2.08 a 2.10 s | 0.043 | 0.001 | Foto |
| `/cafe/visitanos` | 2.68 s | 2.26 a 2.43 s | sin dato | 0.001 | Foto de la ventana |
| `/cafe/creditos` | 1.79 s | 1.80 a 1.93 s | 0.022 | 0.001 | Párrafo de entrada |
| `/cafe/pedido` | 1.98 s | 1.89 a 2.08 s | 0.017 | 0.002 | Párrafo |

- **Inicio:** dos de siete mediciones pasaron de la meta (2.57 y 2.59 s). Las dos fueron la primera ruta de una tanda; sueltas, las cuatro dieron de 2.33 a 2.39 s. Conviene repetirla en la vista previa de Vercel.
- **Origen** subió unos 0.25 s: la página creció con la comparación de lotes y la bolsa, y su elemento principal es el párrafo de entrada, que espera al código de Ladera. Sigue dentro de la meta.
- Las demás páginas quedan iguales, dentro del ruido de la medición.

## Mediciones de V4.12.0

Celosía, medida una vez por ruta sobre Edge:

| Página | LCP | CLS | Elemento principal |
| --- | --- | --- | --- |
| `/inmobiliaria` | 2.03 s | 0.001 | Vista de la torre |
| `/inmobiliaria/piso/5` | 1.96 s | 0.001 | Título |
| `/inmobiliaria/depa/5B` | 2.06 s | 0.000 | Descripción |
| `/inmobiliaria/depa/12PO` | 2.04 s | 0.001 | Descripción |
| `/inmobiliaria/depa/5C` | 1.96 s | 0.000 | Descripción |
| `/inmobiliaria/creditos` | 1.79 s | 0.000 | Párrafo |

**Antes de medir los respaldos sobre la página,** la ficha de 5B daba un CLS de 0.168 y Créditos, 0.199:
- la medida de Archivo copiada de otras demos (Arial al 86.2 %) era 14 % angosta;
- Arial no se estira a la anchura del 118 % de los títulos.

Con Arial al 98.4 % y un respaldo ancho al 127.1 % para los títulos, ninguna ruta pasa de 0.001.

## Mediciones de V4.10.6

| Página | V4.10.5 | V4.10.6 | CLS | Elemento principal en V4.10.6 |
| --- | --- | --- | --- | --- |
| `/` (CV) | 1.24 a 1.28 s | 1.19 a 1.27 s | 0.000 | Foto del CV |
| `/restaurante` | 1.96 s | 2.18 a 2.20 s | 0.000 | Foto de la pasta |
| `/restaurante/carta` | 2.01 s | 1.87 a 1.97 s | 0.000 | Título |
| `/restaurante/locales` | 1.96 s | 1.80 a 1.85 s | 0.000 | Título |
| `/restaurante/locales/xalapa` | 1.85 s | 1.80 a 1.91 s | 0.001 | Párrafo de entrada |
| `/restaurante/conocenos` | 4.39 s | 2.24 a 2.32 s | 0.000 | Foto del local |
| `/restaurante/pedido` | 1.84 s | 1.71 a 1.73 s | 0.000 | Título |

Todo cumple las metas. **Inicio** subió porque la portada quedó más corta, sin la etiqueta ni la nota: en el teléfono la foto asoma en la primera pantalla y pasó a ser el elemento principal. Sin precarga tardaba 2.9 s; con ella, 2.2 s.

**Fuera de Patio 12** (medido una vez, sin cifra anterior): `/gimnasio` 2.17 s y `/taller` 2.77 s. Taller pasa de la meta. Se corrige en su entrega (punto 13 de la lista de cada entrega). Con el paquete común más ligero, ninguna demo puede haber empeorado.

## Mediciones de V4.10.5

Por primera vez, cada tema de Psicólogo por separado. El tema se fija antes de cargar, con dos corridas por tema como mínimo (ocho en Cuaderno). La columna V4.10.4 se midió en la misma máquina, el mismo día, sobre una compilación de `main`.

| Tema de `/psicologo` | V4.10.4 | V4.10.5 | CLS | Elemento principal |
| --- | --- | --- | --- | --- |
| Sala con luz | 2.08 a 2.20 s | 2.04 a 2.06 s | 0.000 | Retrato |
| Neblina | 3.88 a 3.93 s | 2.21 a 2.22 s | 0.053 | Foto del bosque |
| Cuaderno | 2.04 s | 1.89 a 2.00 s | 0.035 | Párrafo de entrada (mide casi lo mismo que la polaroid) |

| Ruta | LCP | CLS | Elemento principal |
| --- | --- | --- | --- |
| `/` | 1.26 s | 0.000 | Foto del CV |
| `/cotizador` | 1.47 a 1.49 s | 0.019 | Párrafo de entrada |
| `/privacidad` | 1.38 a 1.41 s | 0.091 | Lista del aviso |

Todo cumple las metas. Neblina no las cumplía desde V4.10.2, y no se había visto porque solo se medía el tema por defecto.

## Mediciones de V4.10.3

| Ruta | LCP | CLS | Elemento principal |
| --- | --- | --- | --- |
| `/` | 1.24 s | 0.000 | Foto del CV |
| `/cotizador` | 1.59 s | 0.019 | Párrafo de entrada |
| `/psicologo` | 2.08 s | 0.000 | Foto de la portada |
| `/privacidad` | 1.43 s | 0.091 | Lista del aviso |

Las cuatro rutas cumplen las metas.

**`/privacidad` queda cerca del límite de CLS:** al llegar la tipografía Source Serif 4, algunos párrafos cambian de renglón; es una página de puro texto. Mejora posible: precargar esa fuente en esta ruta o aplicar el pendiente 7 de `CLAUDE.md`.

## Cambios de V4.10.9

- **Respaldos medidos sobre el texto real de Ladera** (Archivo y Source Serif 4). Se midió el ancho de cada texto visible, en 390 y 1280 px, con la tipografía y con cada respaldo:
  - Archivo normal mide el 99.6 % de Arial. El respaldo anterior, Arial Narrow sin ajustar, era unos 17 % más angosto;
  - la marca y la cinta usan Archivo condensada: 78.3 % de Arial, con su propia cara por `font-stretch`;
  - Archivo en negrita mide el 96.4 % de Arial Bold;
  - Source Serif mide el 104.3 % de Georgia en el texto, el 101.1 % en los párrafos de entrada (cara aparte, «Ladera Serif Entrada Respaldo») y el 79.5 % de Georgia Bold en los títulos;
  - Android: Roboto al 100.2 % (normal), 103.2 % (negrita) y 84.6 % (condensada). Noto Serif se dedujo de la medida de Celosía, no se midió.
- **Por qué una cara para los párrafos de entrada:** con un solo respaldo de Georgia al 104.3 %, el párrafo de Visítanos ocupaba una línea más y daba un CLS de 0.044. Con su cara al 101.1 %, 0.001.
- **Foto de Inicio en un tamaño intermedio:** con DPR 3 a 390 px el teléfono pedía la foto de 1280 px (191 KB). Nueva versión de 1200 px (124 KB, `interior-1200.webp`, con su registro y su huella).
- **Precarga en el HTML de Inicio y Visítanos:** la precarga por JavaScript llegaba tarde. Ahora `scripts/prerender.mjs` escribe `dist/compartir/cafe-inicio.html` y `cafe-visitanos.html`, la tarjeta de Ladera más un `<link rel="preload" as="image" imagesrcset>`, y `vercel.json` los sirve en esas dos rutas exactas. La foto y la precarga leen el mismo dato (`src/giros/cafe/portada.js`).
- **Movimiento sin framer-motion en Ladera:** el relieve se colorea y la pendiente se traza con el desplazamiento (`animation-timeline: view()`), sin JavaScript. Sin soporte, las franjas aparecen con una transición al verse (`IntersectionObserver`); con movimiento reducido, completas.
- **Lecciones:**
  - el `<link rel="preload">` con `imagesizes` debe ir después de `<meta name="viewport">`: antes, el navegador supone 980 px y elige la foto más grande;
  - cargar diferido el bloque «Trabajemos juntos» (`ComercialCTA`) empujó el pie al llegar y dio un CLS de 0.16 en Pedido: se dejó como importación normal;
  - medir el respaldo por grupos (peso, anchura y tamaño), no con una sola cifra por familia: los títulos en negrita y el texto corrido piden medidas muy distintas.

## Cambios de V4.10.6

- **Paquete común (DEC-021).** Todas las rutas descargaban el estado de Patio 12, su contador flotante y el código del CV. Ahora:
  - el restaurante trae su estado y su contador (`src/giros/restaurante/RestauranteRuta.jsx`);
  - el CV se carga aparte (`src/rutasDemo.js`). La portada llega prerenderizada, enlaza su CSS y precarga su código. Los nombres de los archivos salen del manifiesto de la compilación, que se borra al terminar (`scripts/prerender.mjs`).

  Las demos bajan de 100.4 a 76.2 KB de JavaScript y de 8.8 a 5.4 KB de CSS.
- **La foto del CV, primero.** Con las precargas nuevas delante, la foto llegaba 0.2 s más tarde (1.47 s). Su precarga va ahora al principio de la cabecera, y la portada volvió a 1.2 s. Sin precargar el código del CV ganaba 0.05 s más, pero la hidratación llegaba después: se dejó la precarga.
- **Precarga de la foto principal por página:**
  - Inicio y Conócenos de Patio 12 se suman a Psicólogo (Neblina);
  - la precarga va por ruta exacta, porque en las demás páginas el elemento principal es el título;
  - la foto y la página leen el archivo del mismo lugar (`portada.js`).
- **Fotos de Patio 12 en el tamaño justo:**
  - 46 fotos con versión de 480 px;
  - la del local en tres tamaños (`docs/RECURSOS_RESTAURANTE.md`);
  - recorrer toda la carta en el teléfono baja 887 KB de fotos en lugar de 2.8 MB.
- **Respaldos medidos** de Bitter (114.1 %) y DM Sans (102.1 %). El CLS ya era casi cero en laboratorio; el respaldo cuida el salto en redes lentas reales.
- **Movimiento sin costo de carga:** el título, el párrafo de entrada y las fotos principales no se funden. La foto de portada y el sello se mueven sin cambiar de opacidad.
- **Lecciones:**
  - al quitar algo de una portada, volver a medir: el elemento principal puede cambiar;
  - una precarga nueva delante de la foto principal la retrasa: la de la foto va primero.

## Cambios de V4.10.5

- **Por qué Neblina tardaba:**
  - su portada es una foto a todo lo ancho;
  - en un teléfono de 390 px con pantalla 3x, el navegador necesita unos 1170 px de ancho, y solo había versiones de 1000 y 2000 px, así que bajaba la de 2000 (233 KB);
  - además, la foto se pedía solo cuando ya había llegado el código de la demo (1.6 s).
- **Tamaño intermedio:** `bosque-niebla-1200.webp` (97 KB).
  - Sale del mismo original de Unsplash, con el mismo proceso: Pillow LANCZOS y WebP calidad 72.
  - Queda registrada con su huella en `public/psicologo/medios-origen.json`.
  - Comparada a tamaño real bajo el velo oscuro de la portada, no se distingue de la de 2000 px.

  Con este cambio, 2.9 s.
- **Precarga al entrar directo:** `main.jsx` pide la foto de Neblina desde el principio, mediante `precargarPortada` de `src/rutasDemo.js` y `src/giros/psicologo/portadas.js`. La precarga y el tema leen los mismos tamaños del mismo lugar, para que el navegador no baje la foto dos veces. Con este cambio, unos 2.2 s.
- **Solo en Neblina:** se probó también en Sala con luz y en Cuaderno, y empeoró (2.4 y 2.7 s). Su retrato pesa 43 KB y no era lo que tardaba; pedirlo antes le quitaba ancho de banda al código de la demo, y la portada se dibujaba más tarde.
- **La carga de la portada no funde el título ni el párrafo de entrada:**
  - en Cuaderno, el párrafo de entrada mide casi lo mismo que la polaroid (unos 53 000 px²) y compite con ella por ser el elemento principal;
  - el navegador no da por pintado un elemento que se funde hasta que termina de aparecer: con el fundido, 3 de 6 corridas pasaban de 2.5 s (máximo 2.56 s), y sin él, 6 de 6 quedaban en 2.03 s o menos;
  - por eso solo se escalonan botones, nota y cédula, y las fotos hacen su gesto sin cambiar de opacidad.

  Con eso, ninguna animación nueva retrasa la carga.
- **JavaScript inicial:** de 100.0 a 100.4 KB, por la precarga y los tamaños de las portadas.
- **Lecciones:**
  - medir cada tema o variante, no solo la de entrada (punto 13 de la lista de cada entrega en `PLAN_V4.8.md`; `DEMO_STORAGE` fija el tema);
  - no fundir al cargar lo que puede ser el elemento principal, sea foto o texto.

## Cambios de V4.10.3

- **El cotizador y el aviso de privacidad se cargan aparte** (`src/rutasDemo.js`). El trozo principal bajó de 113.8 a 83.2 KB comprimidos (gzip estándar, mismo método en las dos medidas).
- **Precarga:** el CV precarga el cotizador al pasar el cursor por su enlace o al enfocarlo, así que el clic no espera.

## Lo que queda en el paquete común

Medido en V4.10.6 con los mapas de fuente de la compilación (gzip, demás rutas: 76.2 KB):
- **React y su motor de dibujo** (`react-dom`), unos 55 KB comprimidos, y **React Router**, unos 13 KB: no se pueden quitar.
- **Lo demás**, unos 12 KB sin comprimir (alrededor de 4 KB comprimidos):
  - el armazón (`App.jsx`, rutas, aviso de error y página no encontrada);
  - «Vuelve al cotizador»;
  - las precargas de las fotos principales;
  - lo mínimo de framer-motion (`MotionConfig`).

Sacar más ya no cambia la carga de forma notable. El presupuesto vigila que no crezca.
