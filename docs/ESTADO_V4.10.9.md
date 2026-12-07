# Estado de V4.10.9 · Ladera

7 de diciembre de 2026. Pedido de Ian: la entrega de Ladera con la lista fija de V4.10 (`PLAN_V4.8.md`) y las mejoras de la investigación del mismo día («Sí, Ladera»). Rama `claude/ladera-v4.10.9`, que sale de `claude/entrega-comun-v4.12.1`: se integra después de V4.12.1.

**Versión:** el paquete pasa a 4.12.2, porque no puede bajar de 4.12.1; la entrega conserva el nombre V4.10.9 del plan (DEC-039, propuesta para que Ian la confirme).

## Construido

### Funciones nuevas

- **Lo de hoy en la barra:**
  - la etiqueta de la foto de Inicio es un botón que abre una ficha corta del lote del día (`components/HoyEnBarra.jsx`): finca, altitud, proceso, notas y precios;
  - «Pedir un V60 de…» abre la personalización con ese lote ya elegido;
  - «Ver su ficha completa» lleva a su lote en Origen.
- **Comparar dos lotes** en Origen (`components/CompararLotes.jsx`, `lib/comparar.js`):
  - dos listas para elegir; elegir en un lado el lote del otro los intercambia, así que nunca se compara un lote consigo mismo;
  - cada columna con su relieve y sus datos lado a lado;
  - una frase con las diferencias que salen de los datos: altitud, proceso y precio de la bolsa.
- **Bolsa para recoger** en Origen (`components/BolsaRecoger.jsx`, `state/bolsa.js`):
  - suscripción simulada en cinco estados: inicial, selección, procesando, resultado y cancelada;
  - lote, molienda, cada una, dos o cuatro semanas y el nombre para la bolsa;
  - las tres próximas recogidas, siempre en sábado;
  - pausar, reanudar y cancelar están junto a la suscripción, con confirmación para cancelar;
  - se guarda solo en el navegador y «Borrar mis datos» la quita.
- **Pantalla encendida en Prepara en casa:** mientras corre el temporizador, la pantalla no se apaga donde el navegador lo permite (`src/hooks/usePantallaEncendida.js`, con la API Screen Wake Lock). Se suelta al pausar o terminar y se vuelve a pedir al regresar a la pestaña. Sin soporte, no se promete nada.
- **Cata en el calendario:** al apartar la cata, «Agregar a mi calendario» descarga un `.ics` de 90 minutos en la hora del local, sin el nombre de quien aparta (`state/cata.js`, `eventoDeCata`). Las reservas guardadas antes de esta versión no tienen la fecha completa y no ofrecen el botón.
- **Sello del pedido:** al quedar listo, el número se estampa en cereza, girado 4°.

### Lista fija de V4.10

| Punto | Resultado |
| --- | --- |
| 1. Ficha de identidad | Ya existía (`FICHA_CAFE.md`, v2 «Tueste»); se agregan los respaldos, el movimiento nuevo y las secciones nuevas |
| 2. Aviso de privacidad | Nombra la bolsa y el calendario de la cata; «Borrar mis datos» quita también la bolsa |
| 3. «Cotiza un sitio como este» | `ComercialCTA` con `cotizar="ladera"`, con pruebas del enlace y del contacto real |
| 4. Respaldos medidos | Medidos sobre el texto real por peso, anchura y tamaño (ver «Carga») |
| 5. Mapa compartido | No aplica: Ladera no tiene mapa («Abrir en mapas» explica que no se abre) |
| 6. Variables | Colores, sombras, velo, radios y curva en un solo bloque, compartido con las ventanas (`.ladera-root, .ladera-modal`) |
| 7. Metadatos por ruta | Una descripción propia por página; la de Inicio es la de la tarjeta al compartir |
| 8. Sin aclaraciones repetidas | Fuera «(horario de ejemplo)» del encabezado de Inicio y «el local no existe» de las indicaciones. Se conservan «Ladera es un café ficticio» y la tabla «Horario de ejemplo» |
| 9. Trazabilidad y puertas | Sección «Ladera (V4.10.9)» en `TRAZABILIDAD.md`; puertas en `VALIDACION_V4.10.9.md` |
| 10. Animaciones | Relieve y pendiente ligados al desplazamiento, sello, etiqueta de la foto que se asienta. Todo con versión reducida; la foto principal no se funde |
| 11. Transición de tema | No aplica: un solo tema |
| 12. Estilo de mapa | No aplica |
| 13. Carga y encimados por variante | Un solo tema: las siete rutas medidas |
| 14. Carga más ligera | Foto de Inicio de 1200 px y precarga en el HTML de Inicio y Visítanos |

### Carga

- **Respaldos** en `cafe.css`, medidos con el ancho de cada texto visible en 390 y 1280 px:
  - Archivo normal, 99.6 % de Arial (el respaldo anterior, Arial Narrow sin ajustar, era unos 17 % angosto); en negrita, 96.4 %; condensada, 78.3 %;
  - Source Serif, 104.3 % de Georgia en el texto, 101.1 % en los párrafos de entrada y 79.5 % de Georgia Bold en los títulos;
  - Android: Roboto al 100.2, 103.2 y 84.6 %. Noto Serif se dedujo de la medida de Celosía.
- **Foto de Inicio:** versión de 1200 px (124 KB) para los teléfonos, con su registro y su huella en `fotos-origen.json`.
- **Precarga en el HTML:** `scripts/prerender.mjs` escribe `dist/compartir/cafe-inicio.html` y `cafe-visitanos.html` (la tarjeta de Ladera más la precarga de su foto), y `vercel.json` los sirve en esas rutas exactas. Las demás rutas de Ladera siguen con `cafe.html`.
- **Resultado:** Inicio de 3.91 a 2.38 s (mediana), Visítanos de 2.68 a 2.26–2.43 s; ninguna ruta pasa de un CLS de 0.003. Detalle en `RENDIMIENTO.md`.

### Correcciones que salieron al verificar

- **Créditos:** autor y licencia se encimaban a 320 y 390 px. Ahora son piezas separadas que se parten sin encimarse, cada una de 24 px de alto como mínimo.
- **Tabla de comparación:** a 320 px se desliza a lo ancho; el marco recibe foco para moverla con el teclado.
- **Sello:** se mueve sin cambiar de opacidad, para no perder contraste a medio camino.

### Pruebas y documentos

- `tests/v4109-ladera.test.jsx`: 21 pruebas de la lista fija, la carga, las funciones nuevas y el movimiento.
- `scripts/verify-cafe.mjs`: la ficha del día, la comparación, la bolsa completa, el sello y la descarga del calendario, en los cinco anchos.
- `TRAZABILIDAD.md`, `RENDIMIENTO.md`, `FICHA_CAFE.md`, `SEGUIMIENTO.md`, `DECISIONES.md` (DEC-039), `CLAUDE.md` y `README.md`.

## Lo que no entró

- **Sonido opcional al terminar el temporizador** y **bolsa renderizada con Blender:** esperan la decisión de Ian.
- **Imagen de la tarjeta al compartir:** no se recapturó. La portada solo ganó la indicación de la etiqueta.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.10.9.md](VALIDACION_V4.10.9.md)).
- Desplegado en producción: no; espera el pull request de Ian, después del de V4.12.1.

## Pendiente

- **Ian:**
  - integrar V4.12.1 y luego abrir el pull request de `claude/ladera-v4.10.9`;
  - confirmar DEC-039;
  - decidir el sonido opcional y la bolsa en Blender.
- **Sin comprobar:**
  - **Pantalla encendida en un teléfono real:** probada con la API simulada. Chrome en Android la ofrece; Safari en iOS, desde la versión 16.4.
  - **Precarga en Vercel:** probada en la vista previa local, que imita `vercel.json`. En la vista previa del pull request, `/cafe` debe traer `rel="preload"` en su HTML.
  - **Inicio en laboratorio:** dos de siete mediciones dieron 2.57 y 2.59 s; conviene repetirla en la vista previa de Vercel.
- **Siguiente entrega:** Brío.
