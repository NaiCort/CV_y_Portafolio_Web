# Estado de V4.10.19 · Cotejo

10 de diciembre de 2026. Segunda vuelta de Cotejo (`/despacho`), la siguiente en el orden de DEC-046. Parte de la lista de `docs/investigacion-2026-12/20_Cotejo_segunda_vuelta.md`. Ian aprobó la lista completa, con el borde bajo el cursor («Todas, con A5»). Rama `claude/cotejo-v4.10.19`, desde `main` (`8234d26`, V4.10.18 integrada en los pull requests #115 y #116).

**Versión:** el paquete pasa a 4.12.18.

## Construido

### E1. Encabezado que acompaña

- **Fijo bajo la barra de la demo** (DEC-044), con `useEncabezadoAlBajar` y `useAlInicio`, como el Taller:
  - en el teléfono se esconde al bajar, porque abajo ya está la barra de Llamar, WhatsApp y Cotizar;
  - la marca, las secciones, «Tu expediente» y «Cotizar» vuelven al inicio de su página aunque ya estés en ella.
- **Anclas:** `scroll-padding-top: 127px` en `<html>` en lugar de `scroll-margin-top` de 56 y 96 px por sección.
- **Recibo de la portada:** se pega a 139 px (24 px bajo el encabezado) en lugar de 24 px.
- **Con una ventana abierta,** el bloqueo del desplazamiento pasa de `<body>` a `<html>`, como Brío y el Taller.

### E2. Fechas vivas en el expediente

- **Antes:** las fechas estaban escritas a mano y eran de 2025. En 2026, «lunes 17 de noviembre» caía en martes, y el previo «de noviembre» vencía el mismo día en que se había presentado octubre.
- **Ahora todo sale del día de hoy** (`ciclo()` en `lib/expediente.js`), con el mismo cálculo del Calendario (`habil`, ahora exportado):
  - el previo es el del mes anterior al próximo día 17, o al siguiente día hábil si cae en fin de semana;
  - lo que se pide vence 4 y 3 días hábiles antes («para hoy» si ya pasó);
  - la declaración anterior se presentó 3 días hábiles antes de su 17, y la opinión de cumplimiento al día siguiente, con 30 días de vigencia;
  - la constancia es del segundo día hábil de dos meses atrás.
- **Cuenta regresiva:** «Faltan 7 días», «Falta 1 día» o «Vence hoy», en el previo y en el semáforo.
- **Del 18 a fin de mes** el previo del mes en curso todavía no existe. El ejemplo se muestra como se vería cinco días hábiles antes del siguiente 17, y lo dice: «Ejemplo al lunes 11 de enero…».
- **La portada usa las mismas fechas** (`components/Expediente.jsx`).
- **Mensajes de aviso:** el de las fechas dice «se acerca la fecha límite» en lugar de «faltan tres días», que ya no siempre es cierto.

### E3. Tasas con vigencia

- **Un solo archivo:** `data/tasas.js` guarda la UMA (117.31), la tabla de RESICO, el tope de $3,500,000 al año, la retención de 1.25 % y la vigencia. `lib/calculos.js` los toma de ahí.
- **Línea visible en Calculadoras:** «Tasas vigentes del 1 de febrero de 2026 al 31 de enero de 2027; revisadas el 10 de diciembre de 2026.»
- **Prueba que avisa:** `v41019-cotejo` falla a partir del 1 de febrero de 2027, para no olvidar la UMA nueva.

### E4. Calculadoras como hoja de cálculo

- **Celdas:** cada dato y cada resultado lleva su referencia (B1, B2…).
- **Barra de fórmulas:** al tocar un resultado se ve de dónde sale. Por ejemplo, «=B1 × 1.5 %», «=MIN(B2, B1) × 1.25 %» o «=B1 × B3 × MIN(B2, 365) ÷ 365». La celda elegida queda con el borde de selección. El lector de pantalla oye la fórmula en cada celda, así que la barra es solo visual.
- **Montos con separador de miles** mientras se escriben, sin que el cursor salte. «1e6» se lee como un millón (antes como 16). Hasta 10 cifras enteras y 2 decimales.
- **Aviso del tope de RESICO:** si el ingreso del mes por 12 pasa de $3,500,000, dice cuánto sería al año y que ya no aplica (LISR art. 113-E).
- **Pestañas en un renglón** a 390 px.

### E5. Expediente más completo

- **Buzón tributario:** «lo revisamos el…» (el día hábil anterior), y por qué importa.
- **«¿Qué es esto?»** en dos desplegables: la opinión de cumplimiento (32-D) y el buzón tributario. Fuentes en `INVESTIGACION_DESPACHO.md` §3 y en la página del SAT.
- **Imprimir el previo:** botón y hoja de impresión que deja solo el previo, con una línea de cliente y régimen. Se oculta todo lo que no contiene al previo (`:has()`).
- **Agregar el día 17 a mi calendario:** un `.ics` con el pago de ISR e IVA del mes.

### E6. Calendario

«Agregar a mi calendario» en cada obligación del mes: un `.ics` a las 9:00, con aviso. Se genera en el navegador, con el mismo `src/lib/ics.js` de Brío y el Psicólogo.

### E7. Carga

- **Literata recortada** con fontTools: caracteres del español y peso de 400 a 700, de 52.5 a 32.6 KB (`literata-cotejo.woff2`).
- **El salto de 0.040 venía de otro lado.** El documento 20 lo atribuía a `ch`, como en el Taller; los títulos pasaron a `em` (6.5em y 7.68em), pero el CLS siguió igual. La causa real: con el respaldo (Times), «cuadre antes» cabía en un renglón; al llegar Literata, «antes del 17.» bajaba uno. Ahora va en su propio renglón (`display: block`). Con Literata se ve igual que antes, y con el respaldo parte igual (comprobado a 390 y 1440 px). CLS de 0.040 a 0.001.

### D1. Cuadrícula de hoja de cálculo

En Calculadoras y Precios (`components/FondoHoja.jsx`):

- líneas con CSS, sin imagen;
- letras de columna y números de renglón muy tenues en la orilla; en el teléfono, solo las líneas;
- se desvanece hacia abajo.

La portada se queda con su libro mayor.

### Movimiento

Todo entre 200 y 300 ms, sin rebote, con versión reducida.

- **A1. El recibo se recompone con FLIP** (`hooks/useRecompone.js`, como el reacomodo de Patio 12):
  - ya no se vuelve a montar al cambiar de régimen;
  - lo que se queda se desliza a su lugar y lo nuevo entra con un fundido, en 240 ms;
  - con movimiento reducido, cambia directo.
- **A2. El expediente se cuadra:** al aprobar el previo, en lugar del punto ámbar se traza una paloma que pasa a verde (`components/Paloma.jsx`, `stroke-dashoffset`, 300 ms). Va en el semáforo de la portada y en el de Tu expediente.
- **A3. Palomas de los encabezados de página:**
  - la página carga quieta;
  - al bajar, cada paloma sube a su ritmo y la ámbar se cuadra en el color de la marca (`animation-timeline` con la línea de vista del encabezado);
  - sin la animación por desplazamiento, o con movimiento reducido, se quedan quietas.
  - Nota: antes no se dibujaban al cargar (el documento 20 lo suponía); ya estaban quietas.
- **A4. Celdas que cambian:** al recalcular, solo las celdas cuyo valor cambió parpadean una vez en el verde de selección (200 ms). Las cifras aparecen directas, sin contadores.
- **A5. Borde bajo el cursor,** solo en Calculadoras:
  - la celda de la cuadrícula bajo el cursor se marca con el borde de selección, y su letra y su número se resaltan;
  - solo con un puntero fino que pasa por encima (escritorio);
  - se mueve con `transform` en `requestAnimationFrame`, sin volver a pintar React.

### Fuentes (DEC-045)

- **UMA:** confirmada en el INEGI, $117.31 diarios desde el 1 de febrero de 2026.
- **Buzón:** la página del SAT dice que es el canal de notificaciones y que hay que registrar correo y celular (CFF art. 17-K).
- **Cita:** las dos quedan en `INVESTIGACION_DESPACHO.md` §3.

### De paso

- **Pruebas que dependían de noviembre:** `despacho.test.jsx`, `despacho-expediente.test.jsx` y `verify-despacho.mjs` buscaban «noviembre» escrito a mano. Ahora leen el mes del ciclo, o de la página, y no fallan después del 17.
- **Detalle de cada obligación del Calendario:** el selector de su color gris apuntaba al último hijo, que ahora es el botón. Pasa a `span:not(.d-cal-fecha)`.

## Pendiente

- **PWA del pase de Brío:** sigue esperando tu decisión.
- **Teléfono real y Safari:**
  - el encabezado que se esconde;
  - la impresión del previo;
  - los `.ics` en el calendario del teléfono;
  - las palomas con el desplazamiento (Safari aún no tiene `animation-timeline`; ahí se quedan quietas).
- **Prerender** de las rutas de las demos: al final de la vuelta (DEC-046).
