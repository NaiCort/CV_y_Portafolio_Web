# Estado de V4.10.11 · Psicólogo

8 de diciembre de 2026. Primera demo de la vuelta de mejoras (DEC-043): las mejoras de la investigación del 7/12/2026 para Psicólogo (`04_Psicologo.md`), con el encabezado que acompaña al bajar (`13_Encabezado_y_movimiento.md`) y las ideas de los sitios de referencia (`14_Sitios_de_referencia.md`). Rama `claude/psicologo-v4.10.11`, que sale de `claude/notas-celosia-v4.12.8` (V4.12.8): conviene integrar primero esa.

**Versión:** el paquete pasa a 4.12.9; la entrega conserva el nombre V4.10.11 del plan (DEC-039).

## Construido

### Encabezado que acompaña (DEC-044)

- **Pegado bajo la barra de demo** (`position: sticky; top: 44px`) en los tres temas, con el fondo sólido de cada uno y sin vidrio. Antes se quedaba arriba y, para volver al menú o a «Agenda», había que subir toda la página.
- **En el teléfono (640 px o menos) se esconde al bajar y vuelve al subir** (`src/hooks/useEncabezadoAlBajar.js`):
  - escucha el desplazamiento de forma pasiva, con `requestAnimationFrame`, y solo marca `data-oculto`; el CSS hace el movimiento (200 ms);
  - vuelve en cuanto la persona sube 8 px, cerca del inicio, con el menú abierto o con el foco del teclado dentro;
  - en pantallas más anchas siempre se ve.
  - Sirve para las demás demos: cada una lo recibe en su entrega (DEC-043).
- **Anclas:** `scroll-padding-top` (120 px; 108 px a 760 px o menos) deja el título de la sección debajo del encabezado. Antes cada sección tenía su propio margen de 56 px.
- **La sección visible se marca** en el menú: `aria-current="location"` en su enlace y una línea de 2 px que se desliza bajo él (240 ms; quieta con movimiento reducido). La lleva un `IntersectionObserver` (`useSeccionActiva` en `components/piezas.jsx`).
- **Neblina:** transparente sobre la foto de la portada y sólido al terminarla, con `animation-timeline: scroll(root)` y sin JavaScript. Sin soporte, sólido desde el principio.
- **Menos alto en el teléfono:** 64 px con la marca más chica. La marca de Neblina y la de Cuaderno ocupan dos líneas a 390 px; se revisó en capturas y se ve bien.

### Selector de tema en el encabezado

- Flotaba abajo a la derecha y, en el teléfono, tapaba el párrafo de entrada. Ahora es un botón con la paleta y el color del tema, junto a «Agenda», plegado a cualquier ancho (`components/SelectorTema.jsx`), como en Brío (DEC-042).
- El texto de la guía dice dónde está: «con el botón de la paleta, en el encabezado».

### «Agenda» en la primera pantalla del teléfono

- A 760 px o menos el botón del encabezado se ocultaba, y en el teléfono la acción principal quedaba debajo de la portada. Ahora se ve siempre: a 520 px o menos dice «Agenda» y su nombre accesible sigue siendo «Agenda una llamada».

### Honorarios

- Una línea nueva dice cómo se paga: «Pagas sesión por sesión: no hay paquetes ni pagos por adelantado, y cada sesión lleva su recibo.» (`HONORARIOS.incluye`).
- La investigación pedía contexto junto a los precios. La duración, la modalidad y la factura ya estaban en la página, así que la línea dice solo lo que faltaba.
- Los precios no cambian: 650, 650 y 1,100 MXN, dentro del rango de 500 a 700 MXN por sesión en Xalapa.

### Movimiento al bajar

- **Neblina:** la foto de cada pausa se despeja mientras entra en pantalla (desenfoque de 6 px a 0), con `animation-timeline: view()`. No se mueve: solo gana nitidez. Con movimiento reducido o sin soporte, nítida.
- **Cuaderno:** el título de cada sección lleva su trazo de marcatexto ocre claro (`#EFD089`), que se traza al entrar (300 ms). Uno por título, como pide la ficha. Con movimiento reducido, completo desde el principio.
- **«Respira conmigo»:** el disco sigue una curva senoidal (`cubic-bezier(0.37, 0, 0.63, 1)`) en lugar de `ease-in-out`: empieza y termina cada respiración más suave.

### Lo que no se hizo

- **El arco que se abre en Sala** (`14_Sitios_de_referencia.md`): se dejó fuera para no sumar movimiento a una demo que pide calma.
- **Encoger el encabezado del escritorio al bajar** (de 76 a 60 px): movería el contenido de la página mientras se lee.

## Carga

- Sala y Neblina, igual que V4.12.8, medidas en la misma máquina alternando las compilaciones (`RENDIMIENTO.md`). Sin casos encimados en ningún tema.
- **Neblina:** CLS 0.053, el mismo de V4.10.5; el encabezado no agrega saltos.
- **Cuaderno, revisado a pedido de Ian («Revisar Cuaderno», 8/12/2026):**
  - **No es un retroceso:** V4.10.5 compilada y medida hoy, alternando con esta rama, da lo mismo (2.87 a 3.44 s contra 2.85 a 3.54 s). Los 2.0 s de V4.10.5 se midieron con el Chromium de Playwright; desde V4.12.0 se mide con Edge.
  - **Lo que marca el tiempo es la llegada de las fuentes:** el retrato está descargado hacia 2.1 s, pero el navegador lo registra como elemento principal en el cuadro en que llegan Literata y Caveat (100 KB, pedidas por el CSS hacia 1.8 a 2.1 s). Sin ellas, la portada termina hacia 2.3 s con el párrafo de entrada.
  - **Se probó y no ayudó:** quitar el gesto de la polaroid y de la foto de Sala, y decodificar la foto sin `async`.
  - **Se aplicó:** precargar las dos fuentes al entrar con Cuaderno (`fuentes` en `portadas.js`). Llegan antes del primer dibujo: CLS de 0.033 a 0.000 y unos 0.15 s menos (cuatro de cuatro corridas). Sigue sobre 2.5 s en el laboratorio.
  - **Queda como opción:** aligerar las dos fuentes a los caracteres que usa la demo, con `fonttools` (hay que instalarlo).

## Pruebas y documentos

- `tests/v41011-psicologo.test.jsx`: 7 pruebas: del gancho (se esconde y vuelve en el teléfono, se queda con el menú abierto, siempre se ve en lo ancho), de la precarga de fuentes de Cuaderno (las mismas de `@font-face`, y ninguna en los otros temas), del encabezado con su selector y «Agenda», y de la línea de Honorarios.
- `scripts/verify-psicologo.mjs`:
  - el cambio de tema abre primero el selector plegado;
  - «Cabecera que acompaña» en los tres temas a 1280 px: pegada a 44 px, sólida, con el selector, y el enlace de Honorarios marcado con su título debajo del encabezado;
  - «Cabecera en el teléfono»: «Agenda» visible, se esconde al bajar, vuelve al subir, se queda con el menú abierto y el ancla de Preguntas no queda tapada;
  - «Movimiento al bajar» y «Subrayado de Cuaderno al entrar», con y sin movimiento reducido;
  - la auditoría ya no espera las animaciones ligadas al desplazamiento, que siempre dicen «corriendo».
- Documentos actualizados: `DECISIONES.md` (DEC-044), `FICHA_PSICOLOGO.md`, `TRAZABILIDAD.md`, `RENDIMIENTO.md`, `SEGUIMIENTO.md`, `CLAUDE.md`, `README.md` y `CHANGELOG.md`.
