# Estado de V4.10.13 · Patio 12

8 de diciembre de 2026. Segunda demo de la vuelta de mejoras (DEC-043), con lo investigado el 7 de diciembre para Patio 12 (investigación 05). Pedido de Ian: «Sí, Patio 12», con todo lo que no necesita su decisión. Rama `claude/patio12-v4.10.13`, que sale de `claude/psicologo-v4.10.12` (la tercera parte de Psicólogo, 43ec70e, aún no está en `main`).

**Versión:** el paquete pasa a 4.12.11.

## Construido

### Primera pantalla del teléfono: comida y «Pedir» primero

- **Barra de servicio en una línea:** dos chips, local y modalidad, cada uno con su ícono y una flecha; al tocarlos abren los diálogos de siempre.
  - Nombre accesible fijo, que contiene el texto visible (WCAG 2.5.3, *label in name*): «Local simulado CDMX · Chapultepec, cambiar local» y «Modalidad Cómo pedir, cambiar modalidad».
  - Sin modalidad elegida, el chip dice «Cómo pedir» (antes «Elige cómo pedir», que se cortaba a 390 px).
- **«Mi perfil · demo» y «Mi seguimiento»** pasan al menú en el teléfono; en lo ancho siguen junto a los chips.
- **Portada compacta en el teléfono:** barra de 64 px, botones lado a lado y un solo dato bajo ellos. A 390 × 844 px, la foto de la pasta asoma a unos 530 px, dentro de la primera pantalla.
- **Letra mínima de 12 px:** 22 tamaños de 10 y 11 px subieron a 12 px (11 px en el temporizador flotante, que es un número corto).

### La carta

- **Categorías en chips fijos** (*sticky chip bar*) debajo de 1000 px, en lugar de la lista desplegable: se desplazan de lado, marcan la elegida (`aria-pressed`) y cada uno lleva su cuenta. Es un grupo con nombre («Categoría de la carta»). En escritorio sigue la columna de categorías.
- **Filtro «Evitar»:** leche, huevo o trigo. Quita los platos cuya receta base de ejemplo declara ese alérgeno, queda en la dirección (`?evitar=Leche`) y muestra el aviso de contacto cruzado. Si una categoría se queda sin platos, el mensaje lo dice. Fuentes en `INVESTIGACION_PATIO12.md` (DEC-045).
- **Líneas de puntos** (*dot leaders*) entre el nombre del plato y su precio, como en una carta impresa.
- **`content-visibility: auto`** en los grupos de la carta, con `contain-intrinsic-size: auto 1200px`: el teléfono no dibuja de golpe los platos que están lejos.

### Funciones que ganan pedidos

- **«Pedir lo mismo»:** con el perfil de ejemplo y un pedido terminado, Inicio ofrece «¿Lo de la vez pasada?», con lo que llevaba y cuánto costó.
  - Al tocarlo, los platos que existen en el local actual vuelven al pedido y se abre «Tu pedido».
  - Si no hay visita, empieza una con la misma modalidad; «comer aquí» pasa a «para llevar», porque la mesa necesita su espera.
  - Respeta un pedido confirmado en curso y la espera de mesa.

### Reserva

- **Ocasión (opcional):** cumpleaños, aniversario, reunión de trabajo o comida familiar. Aparece en la confirmación.
- **«Agregar a mi calendario»:** un archivo `.ics` (RFC 5545) con la hora del local convertida a UTC según su zona (`instantInZone`, con `Intl.DateTimeFormat`), 90 minutos, recordatorio una hora antes y la aclaración «No es una reserva real». Reutiliza `BotonCalendario` y `lib/ics.js`.

### Movimiento

- **El plato vuela al pedido:** técnica FLIP (*First, Last, Invert, Play*) con la Web Animations API (`components/vuelo.js`).
  - Una copia de la foto viaja en arco hasta el botón «Pedido» (520 ms, solo `transform` y `opacity`), y el contador salta al aterrizar.
  - La foto se mide antes de cerrar el diálogo y el botón después.
  - Si la foto ya no se ve (en el teléfono, tras bajar hasta «Añadir»), el plato sale del botón pulsado como miniatura 4:3.
  - Con movimiento reducido no hay vuelo: el número cambia en el acto.
- **Seguimiento:** el trazo de cada etapa se dibuja de izquierda a derecha al alcanzarla (450 ms). La palomita de la etapa recién cumplida entra con un rebote leve (*overshoot*). Al abrir el panel, lo ya cumplido está quieto.

### Revisión de fotos (DEC-045 y investigación 05, §4.5)

- Se revisaron las 45 fotos de los 43 platos en una hoja de contacto. Coinciden 40.
- No coinciden:
  - chilaquiles verdes (la salsa no se ve verde);
  - quesadillas de queso (poco reconocible);
  - margarita de limón (coctel ámbar, sin sal);
  - cerveza de la casa (copa con logotipo de una cervecería real);
  - tacos de hongos (botella con marca visible).
- **Reemplazadas el 8/12/2026, con permiso de Ian:** cuatro fotos de Wikimedia Commons y una de Pexels, con su versión de 480 px. La cerveza se recortó arriba para quitar a una persona desenfocada. Fuentes, licencias y criterio en `INVESTIGACION_PATIO12.md` (sección 4); registro en `fotos-origen-patio12.json` (sección v4.10.13); créditos de la carta actualizados.

### Comida corrida: el menú del día de Xalapa (investigación 05, §5)

Pedido de Ian del 8/12/2026: «Sí, agrégalo». Es un modo de la misma demo, no una demo nueva, y solo existe en el local de Xalapa · Centro.

- **Menú del día** (`/restaurante/menu-del-dia`, en el menú principal):
  - un pizarrón con sopa, arroz o espagueti y guisado a elegir, más agua y postre, por un precio fijo de ejemplo ($95);
  - el menú cambia por día de la semana, de martes a domingo, según la hora de Xalapa. El lunes el local descansa: se muestra el menú del martes y lo apartado es para mañana;
  - los guisados con pocas porciones dicen «Quedan N»; los agotados se tachan y reciben el sello «Se acabó»;
  - el cliente pide para llevar o aparta para una hora (de 14:00 a 16:30). El comprobante muestra código, platillos, hora, local y «pagas al recoger», y se puede cancelar. Va aparte del carrito de la carta;
  - si el local elegido no es Xalapa, un aviso dice que la comida corrida solo se sirve allí.
- **Modo dueño** (`/restaurante/menu-del-dia/dueno`, simulado y sin contraseña, con el aviso de que un sitio real pediría entrar):
  - cambia precio, nombres, agua y postre;
  - por cada platillo: marcar «Se acabó», sumar o restar porciones, y quitarlo; puede agregar guisados (hasta cinco);
  - ve la lista de apartados y marca cada uno como entregado;
  - puede volver al menú base del día sin perder los apartados;
  - cada cambio se guarda en el acto y se anuncia («Guardado. La página del menú ya lo muestra.»).
- **En vivo entre pestañas:** el menú vive en `localStorage` (`patio12-menu-del-dia-v1`), como fuente única. La página del cliente escucha el evento `storage`: si el dueño marca «se acabó» en otra pestaña, el platillo se tacha sin recargar; si era el elegido, se suelta y un aviso lo dice.
- **Al cambiar el día** vuelve el menú base. «Borrar mis datos» también borra el menú del día, y el aviso de privacidad lo menciona.
- **Movimiento:** el sello «Se acabó» se estampa con un rebote leve (escala 1.9 a 1, `cubic-bezier(0.34, 1.56, 0.64, 1)`), y el comprobante se asienta. Con movimiento reducido, nada se mueve.
- Platillos de fonda inventados para la demo, sin afirmaciones de salud ni de alérgenos (DEC-045). La ficha de Xalapa enlaza al menú del día.

## Lo que encontró la revisión

- **Capturas de página completa en blanco:** la página usa `scroll-behavior: smooth`, así que `scrollTo` no llegaba a disparar las entradas. No era un fallo del sitio; el script de capturas ahora baja con la rueda.
- **El vuelo salía de fuera de la pantalla:**
  - en el teléfono, la foto del diálogo ya quedó arriba al llegar a «Añadir»;
  - con el diálogo abierto, el cuerpo de la página tiene `overflow: hidden` y la barra fija pierde su lugar, así que el botón «Pedido» se medía 6 500 px más arriba.

  Se corrigió midiendo cada cosa en su momento, y con el botón pulsado como respaldo.
- **Nombres de los chips:** el texto oculto dejaba «Chapultepec , cambiar local», con un espacio suelto, y el nombre cambiaba con el ancho. Ahora es fijo.
- **Desborde a 320 px:** dos suites fallaban porque un botón tapaba a otro. En Inicio, los dos botones de la portada lado a lado medían 355 px; en la Carta, la lista «Evitar» no bajaba de 160 px dentro de la rejilla de dos columnas. Ahora los botones bajan de línea debajo de 360 px, la lista se ajusta a su columna y el chip de modalidad se ve entero.
- **Encimados falsos en la Carta:** con `content-visibility: auto`, la herramienta medía los grupos lejanos sin dibujar. `scripts/encimados.mjs` ahora dibuja todo antes de medir.
- **Comida corrida:**
  - axe midió el botón «Se acabó» del modo dueño a mitad de su transición de color (contraste 2.71). La prueba espera a que terminen las transiciones antes de medir; el color final pasa;
  - a 390 px, el botón de quitar bajaba solo a otra línea: ahora va junto al nombre;
  - el precio del pizarrón quedaba mal alineado en el teléfono: ahora va en una línea;
  - el encabezado mostraba otro local (CDMX): se agregó el aviso de que la comida corrida solo está en Xalapa.
- **Filtro sin resultados:** «Postres» sin leche dejaba la lista vacía con el mensaje genérico; ahora explica por qué.

## No incluido

- **Para otra vuelta:**
  - combinaciones sugeridas («Va bien con…»);
  - tiempo estimado por local y por hora;
  - reacomodo FLIP de la carta al cambiar de categoría.
- **El prerenderizado,** al final de la vuelta de mejoras, para todas las demos.

## Validación

En `VALIDACION_V4.10.13.md`.
