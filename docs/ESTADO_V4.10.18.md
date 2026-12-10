# Estado de V4.10.18 · Rosales y Vértice

10 de diciembre de 2026. Segunda vuelta del Taller (`/taller`), la siguiente en el orden de DEC-046. Parte de la lista de `docs/investigacion-2026-12/19_Taller_segunda_vuelta.md`. Ian aprobó la lista completa, con el disco de freno («Todas, con A4»). Rama `claude/taller-v4.10.18`, desde `main` (`d75f51d`, V4.10.17 integrada en el pull request #114).

**Versión:** el paquete pasa a 4.12.17.

## Construido

### E1 a E3. Encabezado, selector y cambio de taller

- **Encabezado que acompaña** (DEC-044), con `useEncabezadoAlBajar` y `useAlInicio`:
  - se queda pegado bajo la barra de la demo;
  - en el teléfono se esconde al bajar, para no sumar tres barras;
  - los enlaces y «Agendar cita» vuelven al inicio de su página aunque ya estés en ella.
- **Anclas:** `scroll-padding-top: 125px` en `<html>` en lugar de `scroll-margin-top` por sección. Con una ventana abierta, el bloqueo del desplazamiento pasa de `<body>` a `<html>`, como Brío.
- **Selector de taller en el encabezado** (DEC-042): un botón redondo que despliega las dos opciones. Ya no flota sobre la barra inferior del teléfono.
- **Cambio de taller** (DEC-025):
  - regresa al inicio de la página;
  - con una transición de vista de 320 ms, el nombre de un taller se transforma en el del otro (`view-transition-name: t-marca`) y el resto se funde;
  - con movimiento reducido, o sin View Transitions, cambia directo.

### E4. Carga

- **Saira recortada** con fontTools: caracteres del español, peso de 600 a 800 y anchura de 85 a 108 %, de 98.9 a 37.1 KB (`saira-taller.woff2`).
- **Respaldo medido:** cinco `@font-face` de Arial Bold con `size-adjust` por tramo de anchura, en lugar de Arial Narrow sin ajustar.
- **El salto de 0.036 venía del título:** `max-width: 12ch` se medía con el «0» de la fuente que hubiera, y al llegar Saira el título pasaba de 4 a 3 renglones. Ahora es `7.27em` (el mismo ancho con Saira). CLS de 0.036 a 0.002.
- **Foto de portada precargada** al entrar directo a `/taller`, la del taller guardado en el navegador (`portada.js` y `src/rutasDemo.js`), con el mismo `srcset` que usa la portada para que no baje dos veces.
- **Resultado:** ver la validación. Vértice baja de 2.75 a 2.59 s de mediana; Rosales queda igual (unos 2.6 s), sin el salto. La meta de 2.5 s no se alcanza en este equipo; falta lo que ya estaba previsto: el prerender, al final de la vuelta.

### E5. «Consulta tu auto» como inspección digital

- **Registro de la orden** con hora («9:10 Recibido… · 10:42 Diagnóstico con fotos enviado… · 10:44 Lo abriste»):
  - el último paso dice que el taller espera tu visto bueno;
  - al enviarlo se anota la hora real y quién firmó (`registroDe`, `horaRegistro` y `aprobadoA` en `lib/orden.js`);
  - si no autorizas nada, el registro lo dice.
- **«Revisamos y está bien»:** cinco puntos revisados por taller, además de las partidas.
- **Imprimir la orden:** botón y hoja de impresión que deja solo la orden, sin botones ni la demo alrededor.
- **En Vértice,** el enlace de Mi garaje dice «Ver la inspección con fotos».
- **Fotos por hallazgo:** siete fotos de Wikimedia Commons, una por hallazgo, descargadas con permiso de Ian:
  - a la derecha de la partida en el escritorio y arriba en el teléfono, con la nota «Foto de ejemplo» (no son del auto de la orden);
  - el hallazgo que aparece durante la reparación (el disco de Rosales) también lleva la suya;
  - recortadas a 4:3 en WebP de 480 y 960 px, 307 KB entre las 13 (`public/taller/inspeccion/`);
  - la del amortiguador mide 640 px de origen y no se agranda: solo va en 480;
  - autor, licencia, cambios y huella en `medios-origen.json` y `FOTOS_INSPECCION` (`data/medios.js`), con su lista en Créditos;
  - los bujes de Vértice quedan sin foto: no encontré una que sirva.

### E6. Mapa sobre el mapa base

- `components/mapaMotor.js` usa `src/lib/mapaBase.js`, como Brío, Psicólogo y Patio 12. El Taller ya no arma MapLibre por su cuenta.
- Al elegir sucursal, el mapa se mueve igual que antes (`easeTo` de 400 ms; directo con movimiento reducido). Un `flyTo` de 800 ms que no estaba en la lista se quitó en la revisión.
- **De paso, para todos los mapas oscuros:** la consola avisaba una vez «Image "wood-pattern" could not be loaded», también en Brío. `corregirEstilo` quita esa textura y deja la capa con opacidad 0: con la imagen transparente ya no se veía, así que ningún mapa cambia de aspecto.

### A1 y A2. El tablero se enciende

- **Una sola vez,** cuando el tablero entra en pantalla (IntersectionObserver, 60 %):
  - los seis testigos se encienden juntos;
  - se apagan uno por uno en 1.2 s.
- **Testigos urgentes:**
  - aceite, frenos y temperatura (los que dicen «Detente») parpadean dos veces a 1 Hz y se apagan; solo el testigo elegido queda encendido;
  - nunca parpadeo continuo; 1 Hz está muy por debajo de los 3 destellos por segundo de WCAG 2.3.1.
- **Colores (DEC-045):** siguen ISO 2575, citada en `INVESTIGACION_TALLER.md` §8:
  - rojo para detenerse y ámbar para las demás advertencias;
  - ningún testigo de falla se enciende en verde, porque el verde es solo informativo (corregido en el camino: Llantas salía en verde).
- **Sin afirmaciones de más:** no se dice que los autos prueben sus focos al dar contacto.
- **En Vértice,** un velocímetro y un tacómetro barren al tope y regresan mientras se enciende.
- **Con movimiento reducido:** nada se mueve ni parpadea; solo el testigo elegido está encendido.
- **Revisión de Ian (10/12/2026):** los urgentes se quedaban en rojo y parecían elegidos sin haberlos tocado. Ahora se apagan tras parpadear; `verify-taller-v41018` comprueba que, al terminar, todos los no elegidos tienen el mismo color.
- **Número de teléfono del encabezado:** con el selector dentro, el de Rosales no cabe por debajo de 500 px (medido en Edge) y ahí se esconde; abajo queda «Llamar». El de Vértice cabe a cualquier ancho. De 381 px en adelante, todo lo demás se ve como en `main`.

### A3. El registro se marca paso a paso

Al abrir la orden, cada paso aparece 120 ms después del anterior, en 240 ms (`--i`). Con movimiento reducido aparecen ya marcados.

### A4. Disco de freno que gira con el desplazamiento

- **Dónde:** en «Precios desde», bajo el texto de la columna izquierda.
- **El modelo, propio** (`scripts/disco-freno-taller.blend.py`, Blender 5.3 con Cycles):
  - disco ventilado y perforado, con sombrero de fundición y pinza;
  - fondo transparente, así que sirve en los dos temas;
  - el disco se repite cada 72° (cinco birlos y barrenos cada 36°), así que 60 cuadros dan un giro continuo.
- **Peso:** 60 WebP de 389 × 318 px, 394 KB en total (`scripts/disco-freno-taller-webp.py`).
- **Cuándo bajan** (`components/DiscoFreno.jsx`):
  - en pantallas de 900 px o más, al acercarse a la sección;
  - al cargar la página, a lo más baja la imagen fija (7 KB);
  - en el teléfono, con movimiento reducido o con ahorro de datos, se queda la imagen fija.
- **Lectores de pantalla:** es decorativo (`alt=""`).
- **Créditos** lo dicen, y también que Saira va recortada.

### De paso

- **Presupuesto:** al pasar los cuatro mapas por `mapaBase`, Rollup nombra «mapaBase-» al trozo de MapLibre (antes «maplibre-gl-»). `scripts/presupuesto.mjs` lo excluye igual que antes; el peso no cambió.
- **Guía de la demo:** explica el selector redondo del encabezado.

## Pendiente

- **PWA del pase de Brío:** sigue esperando tu decisión.
- **Teléfono real y Safari:** el encabezado que se esconde, la transición de vista, el tablero y el disco.
- **Prerender** de las rutas de las demos: al final de la vuelta (DEC-046). Es lo que falta para la meta de 2.5 s.
