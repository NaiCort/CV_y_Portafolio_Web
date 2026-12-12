# 20 · Cotejo, segunda vuelta: recorrido, medición y lista

10 de diciembre de 2026. Pasos 2 y 3 de la receta (`CONTINUAR.md` 2.1), antes de construir. Base: `09_Cotejo.md`, `13` §4.5, `14` §4.5, `FICHA_DESPACHO.md` e `INVESTIGACION_DESPACHO.md`. Ian aprobó la lista completa, con A5 («Todas, con A5»). **Construida en V4.10.19** (versión 4.12.18), en la rama `claude/cotejo-v4.10.19`: detalle en `ESTADO_V4.10.19.md`. Dos supuestos de este documento resultaron falsos al construir: el CLS de 0.040 no venía de `ch` (venía de un renglón que con Times cabía y con Literata no), y las palomas de los encabezados no se dibujaban al cargar (ya estaban quietas).

## Lo visto en el sitio publicado

Recorrido en Edge de las diez rutas de `/despacho`, a 1440 y 390 px.

| Punto | Observación |
| --- | --- |
| Consola y archivos | Sin errores, sin avisos y sin archivos rotos en las diez rutas, a los dos anchos |
| Encabezado | Se va con la página al bajar, en todas las rutas. En el escritorio, a 1,400 px de desplazamiento ya no hay «Tu expediente» ni «Cotizar» a la vista. En el teléfono queda la barra de abajo (Llamar, WhatsApp, Cotizar) |
| Portada | Se lee bien: el libro mayor con palomas detrás del título enorme, editorial y sobrio. En el escritorio queda una franja vacía de unos 100 px entre el encabezado y el libro mayor |
| **Tu expediente: fechas de 2025** | El perfil de ejemplo tiene las fechas escritas a mano: «Vence el lunes 17 de noviembre», «Antes del jueves 13 de noviembre», «viernes 14 de noviembre». **En 2026 el 17 de noviembre fue martes, el 13 viernes y el 14 sábado:** son los días de 2025. Además se contradice: dice que las declaraciones de octubre se presentaron el 14 de noviembre, pero el previo «de noviembre» vence el 17 de noviembre (ese día vencía octubre; noviembre vence el 17 de diciembre). Hoy, 10 de diciembre, el expediente habla de fechas pasadas |
| Calendario fiscal | Sí calcula las fechas («jueves 17: ISR e IVA del mes, pago de lo que corresponde a noviembre»). No ofrece añadir la fecha al calendario |
| Calculadoras | Tres pestañas (RESICO, aguinaldo, finiquito) con campos y resultado en renglones del libro mayor. No muestran de dónde sale cada cifra. La vigencia solo aparece en la bajada («con las tablas y la UMA de 2026») |
| Calculadoras con datos extremos (`break-ui`, a 390 px) | Con $999,999,999,999 al mes calcula RESICO al 2.5 % sin avisar que RESICO es solo hasta $3.5 millones al año. «1e6» se lee como 16. El campo no pone separador de miles y a 390 px corta las cifras largas. Las pestañas se parten en dos renglones («Finiquito» queda solo abajo) |
| Expediente | No explica qué es la opinión 32-D, no se puede imprimir el previo y el buzón no dice cuándo se revisó |

## Medido (rama desde `main` `8234d26`, `vite preview`, Edge)

| Herramienta | Resultado |
| --- | --- |
| `audit:cwv`, tres veces | Portada de 2.06 a 2.50 s, **CLS 0.040 (el título)**; Calculadoras de 1.86 a 2.02 s; Expediente de 1.81 a 2.00 s; Calendario de 1.82 a 2.03 s, con CLS de 0.000 a 0.002. Meta: 2.5 s |
| Origen del CLS | El título de la portada usa `max-width: 11ch`. Es el mismo caso que el Taller en V4.10.18: mientras llega Literata, el `ch` se mide con el «0» de la fuente de respaldo y el título cambia de renglones. En `em` no depende de la fuente |
| Pesos | Literata 52 KB (sin recortar; la de Psicólogo quedó en 33 KB) e Instrument Sans 30 KB |
| `audit:encimados`, diez rutas, de 320 a 1980 px | Solo la portada de 1280 px en adelante: la caja del renglón «antes del 17.» baja 3 a 10 px sobre el párrafo, por el interlineado de 0.92. A la vista hay 25 px de aire. Falso positivo, como el de la orden girada del Taller |
| `impeccable detect` a 390 y 1280 px (Inicio, Calculadoras, Expediente, Calendario, Precios) | Sin hallazgos |

## Lista propuesta

**Estructura**

- **E1. Encabezado que acompaña** (DEC-044), con `useEncabezadoAlBajar` y `useAlInicio`. En el teléfono se esconde al bajar, porque abajo ya está la barra de contacto. Los `scroll-margin-top` de 56 y 96 px pasan a un solo `scroll-padding-top`, y el recibo fijo (`top: 24px`) baja para no quedar debajo del encabezado.
- **E2. Expediente con fechas vivas** (corrige el error de arriba). Las fechas se calculan con el mismo código del Calendario: el previo del mes anterior vence el 17 o el siguiente día hábil, y lo que te pedimos vence unos días hábiles antes. Así nunca vuelve a quedar viejo ni a contradecirse. Suma:
  - la cuenta al 17 («Faltan 7 días»): es una fecha real del calendario fiscal, no urgencia falsa;
  - «Añadir al calendario» (`.ics`) para el vencimiento, con `src/lib/ics.js`.
- **E3. Tasas con vigencia en un solo lugar:**
  - un archivo con la UMA, la tabla de RESICO y el tope de $3.5 millones, cada uno con su fuente y su vigencia;
  - una línea visible en Calculadoras: «Tasas vigentes del 1 de febrero de 2026 al 31 de enero de 2027»;
  - una prueba que falla a partir del 1 de febrero de 2027, para que nadie olvide poner la UMA nueva que publica el INEGI en enero.
- **E4. Calculadoras como hoja de cálculo** (idea de Ian, `09` §4.1, nivel 3):
  - el resultado en celdas con su columna y su renglón (A1, B2…);
  - al tocar una celda se ve su fórmula en una barra de fórmulas («=B1 × 1.5 %»): enseña de dónde sale la cifra;
  - montos con separador de miles mientras se escriben;
  - aviso cuando el ingreso del mes, a ese ritmo, pasa de $3.5 millones al año, y RESICO ya no aplica por encima;
  - pestañas que caben en un renglón a 390 px.
- **E5. Expediente más completo:**
  - buzón tributario con «revisado el …» y por qué importa (ahí llegan las notificaciones del SAT);
  - «¿Qué es la opinión 32-D?» con su explicación corta;
  - imprimir el previo, con hoja de impresión, para quien lo lleva a firmar.
- **E6. Calendario:** «Añadir al calendario» en cada obligación del mes (`.ics`).
- **E7. Carga:** el título en `em` en lugar de `ch` (quita el CLS de 0.040) y Literata recortada con fontTools, como en Psicólogo.

**Diseño**

- **D1. Cuadrícula de celdas de hoja de cálculo como fondo** en Calculadoras y Precios: líneas con CSS (sin imagen), con las letras de columna y los números de renglón muy tenues en la orilla. La portada se queda con su libro mayor (en V4.10.20, a pedido de Ian, la portada también es una hoja de cálculo: `21_Cotejo_portada_celdas.md`).
- **D2.** Las palomas del libro mayor son la identidad y no se tocan. «Así trabajamos cada mes» ya va por pasos con fechas: se queda.

**Movimiento** (de 200 a 300 ms, sin rebote, con versión reducida)

- **A1. El recibo se recompone con FLIP** al cambiar de régimen: lo que se queda se desliza a su nuevo lugar y lo nuevo entra. Reutiliza el FLIP con WAAPI de Patio 12, sin dependencias nuevas.
- **A2. El expediente se cuadra:** al aprobar el previo, su renglón pasa de ámbar a verde y la paloma se traza (`stroke-dashoffset`, 300 ms).
- **A3. Palomas de los encabezados de página ligadas al desplazamiento** (`animation-timeline: view()`), en lugar de dibujarse al cargar: la página carga quieta.
- **A4. Celdas que cambian:** al recalcular, solo las celdas cuyo valor cambió parpadean una vez en el verde de selección de una hoja de cálculo (200 ms). Las cifras aparecen directas: la ficha prohíbe contadores que suben solos.
- **A5. Opcional, decide Ian:** la celda bajo el cursor se marca con el borde de selección, solo en el escritorio y solo en Calculadoras (`09` §4.1, nivel 2). Puede verse como truco; por eso va aparte.

**Fuentes (DEC-045, dinero y ley)**

- UMA de $117.31 diarios, vigente del 1 de febrero de 2026 al 31 de enero de 2027, publicada por el INEGI.
- Tabla mensual de RESICO para personas físicas y tope de $3.5 millones al año: artículo 113-E de la Ley del ISR, ya citado en `INVESTIGACION_DESPACHO.md`.
- Buzón tributario: [SAT, ¿qué es el Buzón Tributario?](https://www.sat.gob.mx/minisitio/BuzonTributario/index.html).
- Lo que se agregue de la opinión 32-D se cita en `INVESTIGACION_DESPACHO.md` antes de escribirlo en la demo.

**Fuera de la lista:**
- cifras que cuentan hasta su valor y gráficas que suben (prohibidas por la ficha);
- un portal del cliente completo (la ficha decidió «Tu expediente, ligero»);
- Blender: Cotejo se apoya en documentos dibujados con HTML;
- el video Manim de «cómo se calcula el ISR de un RESICO», que es para LinkedIn y no va en la demo.
