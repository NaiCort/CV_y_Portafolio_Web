# Estado de V4.10.16 · Brío

9 de diciembre de 2026. Segunda vuelta de Brío en la vuelta de mejoras (DEC-043). Investigación previa: `docs/investigacion-2026-12/07_Brio.md`, `12` (Brío), `13` §4.3 y `14` §4.3, con el plan de `CONTINUAR.md` 2.3. Ian aprobó toda la lista («Todas las de la lista»). La versión instalable del pase (PWA) no entra: sigue esperando su decisión. Rama `claude/brio-v4.10.16`, desde `main` (`4f75251`).

**Versión:** el paquete pasa a 4.12.15.

## Construido

### A. Estructura

1. **E1. Encabezado que acompaña** (DEC-044, `src/hooks/useEncabezadoAlBajar.js`): el encabezado y el menú del teléfono pasan a una franja a todo lo ancho (`.b-header-bar`), `sticky` bajo la barra de demo (44 px), con el fondo del tema. Al despegarse lleva una línea fina abajo. En el teléfono se esconde al bajar (180 ms, `ease-in`) y vuelve al subir; con el menú abierto no se esconde. El selector de tema sigue dentro del encabezado (DEC-042).
2. **E2. «Reservar clase» siempre a la mano en el escritorio:** queda en el encabezado fijo. En el teléfono el encabezado vuelve con un gesto hacia arriba.
3. **E3. Enlaces que vuelven arriba en la misma página:** `alInicio` sale de `CafeApp.jsx` a un hook común, `src/hooks/useAlInicio.js`, que usan Ladera y Brío. El logotipo, los enlaces, «Carrito», «Entrar» y «Reservar clase» suben al inicio de su página aunque ya estés en ella (suave, o instantáneo con movimiento reducido) y el foco vuelve al título. Con ancla («Sucursales» estando en `/gimnasio#sucursales`) vuelve a la sección, bajo el encabezado.
4. **Anclas bajo el encabezado:** `scroll-padding-top` en la raíz mientras Brío está montado (`:root:has(.brio-root)`: 132 px, 120 px hasta 640 px de ancho), en lugar del margen propio de cada sección. Las tarjetas de planes del teléfono se apilan a 120 px; la ficha del producto y el resumen del pago quedan a 140 px.
5. **Ventanas sobre el encabezado fijo:** la ventana compartida (`Modal.jsx`) bloquea el desplazamiento con `overflow: hidden` en `<body>`. Como `<html>` ya tiene `overflow-x: clip`, el body pasaba a desplazarse por su cuenta y el encabezado se iba de la vista detrás del velo. En Brío el bloqueo pasa a `<html>` mientras una ventana está abierta (`:root:has(dialog.b-modal[open])`); las demás demos no cambian.

### B. Diseño

1. **D1. El disco de la portada bajo el encabezado:** revisado en capturas a 390 y 1440 px. Pasa por debajo del encabezado sólido sin cortes raros.
2. **D2. El pase crece de tarjeta a sección** (*card expansion*, referencia Fitonist). «Tu pase, en tu teléfono» es ahora una franja oscura a todo lo ancho (`.b-socio-banda`, con los colores oscuros de cada tema). Al entrar en pantalla se abre de tarjeta redondeada a sección completa, con `clip-path: inset()` ligado a su paso por la pantalla (`animation-timeline: view()`, de `entry 0%` a `cover 40%`). La sangría es `clamp(8px, 4vw − 8px, 64px)`, para que en el teléfono el recorte no corte el texto. No mueve nada: solo recorta. Con movimiento reducido, o sin soporte, la franja ya está abierta.
3. **D3. Imagen divisoria con escala 1.2 → 1** (*scroll-driven scale*, referencia Fenriz). Una franja a todo lo ancho entre el pase y los planes: un estante de mancuernas de peso creciente, antes de «Tres niveles de experiencia».
   - **Movimiento:** la foto pasa de escala 1.2 a 1 mientras su franja entra en pantalla (de `entry 0%` a `cover 50%`). Usa una línea de tiempo de vista con nombre (`view-timeline: --b-divisoria`): la mide el marco, que no cambia, y no la foto, que se escala. El marco recorta lo que sobra. Con movimiento reducido o sin soporte, queda a escala 1.
   - **Medidas:** 40 % del ancho de la pantalla, hasta 560 px de alto; en el teléfono, 3:2. El alto va con `min()` y no con `aspect-ratio`, porque junto con `max-height` limitaba también el ancho y la franja no llegaba al borde.
   - **Junto a los planes:** los planes empiezan con aire después de la foto, y en Distrito su fondo ya no sube 72 px sobre ella.
   - **La foto:** el estante de mancuernas de la página *Marines' voices echo, prompt new gym hours* (Lance Cpl. Jason Jimenez, Cuerpo de Marines de EE. UU., dominio público), en Wikimedia Commons. Se descargó con permiso de Ian la versión de 3840 × 2560 px (1.2 MB; el original mide 5616 × 3744). Se recortó la franja baja, para dejar fuera la fila de pesas en libras y a las dos personas del fondo, y se pasó a blanco y negro con Pillow.
   - **Archivos:** WebP a 640, 1280, 1920 y 2880 px (11, 30, 53 y 91 KB), con `srcset` y carga diferida. Es decorativa (`alt=""`). Va registrada con su huella en `medios-origen.json` y en Créditos.

### C. Movimiento (siempre con versión reducida)

Arquetipo enérgico: 100 a 250 ms con `ease-out-expo` (`--b-ease-expo: cubic-bezier(0.16, 1, 0.3, 1)`).

1. **A1. Tipografía cinética** (*kinetic typography*): «Entrena» pasa de `font-stretch` 112 % a 62 % en los primeros 180 px de desplazamiento. Es solo CSS (`animation-timeline: scroll(root block)`), dentro de `@supports` y `prefers-reduced-motion: no-preference`. Cada línea lleva `contain: layout`. Medido: el título no cambia de alto y lo de abajo no se mueve (prueba de navegador), y el CLS de la portada es 0.004, igual que en `main`.
   **Desviaciones del plan:**
   - el plan pedía de 150 % a 100 %, pero 150 % no cabe a 390 px; se parte del ancho que ya tenía (112 %) y se comprime;
   - se usa `scroll()` y no `view()`, porque la portada empieza dentro de la pantalla;
   - con `view()` y un tramo más largo la compresión pasaba casi entera detrás del encabezado fijo en el escritorio.
2. **A2. Aforo tipo odómetro** (*rolling digits*, `components/Odometro.jsx`): cada cifra es una tira de dígitos (`::before`, del 0 al 9) que se desliza tras una ventana con `clip-path`. Se desliza en 200 ms con `ease-out-expo` (antes la cifra saltaba). Lo usan «Ahora mismo» y la lista de sucursales. El texto que leen los lectores de pantalla sigue siendo la cifra entera; las tiras van con `aria-hidden` y sus dígitos no son texto. Las unidades conservan su tira al cambiar de 2 a 3 cifras: cuentan desde la derecha. Con movimiento reducido, cambian sin transición.
3. **A3. De la clase a la reserva con elemento compartido** (View Transitions, `components/reservaCompartida.js`):
   - **En Clases:** la fila del horario se convierte en la ventana de reserva y vuelve a su fila al cerrar (`flushSync`). La fila y la ventana comparten el nombre `b-reserva` (250 ms).
   - **Entre páginas:** la tarjeta de clase de Inicio viaja hasta la ventana de reserva en Clases. Como en Ladera, se usa `document.startViewTransition` con espera asíncrona (MutationObserver, límite de 1.5 s) hasta que la ventana está abierta.
   - Solo con el ratón y el botón izquierdo, sin teclas de modificación; Ctrl + clic sigue abriendo una pestaña. El primer toque en el teléfono sigue solo activando la tarjeta.
   - Sin la API, con movimiento reducido, o si el origen no se ve, abre sin transición.
4. **A4. Mapa:** al elegir sucursal, MapLibre vuela hasta ella en 800 ms (`flyTo`; antes `easeTo`), con un acercamiento mínimo de 13.5. Con movimiento reducido salta directo (`jumpTo`).

### D. Carga

1. **Anybody recortada** con fontTools (`subset` y `varLib.instancer`): los caracteres del español, sin *hinting*, conservando todo el eje de anchura (50–150 %) que usan los títulos y la tipografía cinética, y el peso de 400 a 900. El archivo pasa de 55.6 a 34.0 KB. Lleva nombre nuevo (`public/gimnasio/anybody-es.woff2`), porque las fuentes se sirven como inmutables; se retira `anybody-latin.woff2`.
2. **Código de Brío:** de 39.4 a 40.1 KB de JavaScript y de 11.3 a 11.9 KB de CSS, con gzip. Va en el trozo diferido de la demo. El código inicial no cambia: 93.4 y 85.6 KB.

### De paso

- Las tarjetas de planes del teléfono quedan a una altura fija: si siguieran al encabezado que aparece y desaparece, se moverían bajo el dedo (la suite completa de Brío lo detectó).
- `scripts/verify-gimnasio.mjs` espera a que termine la transición de la ventana (su promesa `finished`) antes de elegir lugar: mientras corre, el navegador no entrega los clics a la página.

## Pendiente

- **PWA del pase:** decisión de Ian (dependencia nueva, `vite-plugin-pwa`).
- **Teléfono real:** pantalla encendida, vibración, giro del disco, tipografía cinética y transiciones de vista en Safari.
- Prerender de las rutas de las demos: al final de la vuelta (Ian, 8/12/2026).

## Validación

En `VALIDACION_V4.10.16.md`.
