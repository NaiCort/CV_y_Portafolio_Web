# Validación de V4.10.19

**Entorno:** Node 26.14.0, Windows 11, 10 de diciembre de 2026. Las suites de navegador corren sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm test` | Código 0: 645 pruebas en 70 archivos. Las 22 nuevas de `v41019-cotejo` cubren:<br>- las tasas en un solo archivo y su línea de vigencia;<br>- la prueba que falla desde el 1 de febrero de 2027;<br>- el ciclo del expediente el 10 de diciembre, con el 17 en fin de semana y después del 17;<br>- 730 días seguidos sin contradicciones (vencimiento en día hábil, nada antes de hoy ni vencido);<br>- la portada con las mismas fechas y su paloma;<br>- la cuenta regresiva, el buzón revisado, los dos «¿Qué es…?», imprimir y el calendario del previo;<br>- la paloma trazada al aprobar y el aviso «Ejemplo al…»;<br>- la hoja de impresión;<br>- un `.ics` por obligación del Calendario;<br>- el separador de miles y «1e6»;<br>- las celdas B1 a B6, la barra de fórmulas y el aviso del tope de RESICO;<br>- la cuadrícula en Calculadoras y Precios, y el borde bajo el cursor solo en Calculadoras;<br>- las pestañas en un renglón;<br>- el encabezado fijo y `scroll-padding-top`;<br>- los títulos en `em`, «antes del 17.» en su renglón y Literata recortada;<br>- el recibo que no se vuelve a montar;<br>- las palomas ligadas al desplazamiento.<br>`despacho.test.jsx` y `despacho-expediente.test.jsx` ya no buscan «noviembre» escrito a mano |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0, 6 de 6: JavaScript inicial de 93.6 de 94 KB en la portada y 85.8 de 86 KB en las demás rutas; la ruta más pesada, 61.0 de 70 KB |
| `npm run test:browser:despacho:v41019` | Código 0: 8 de 8, con axe en los escenarios de página. Ver el detalle abajo |
| `npm run test:browser:despacho` | Código 0: 5 de 5, de 320 a 1440 px. Ahora lee el mes de la página |
| `node scripts/encimados.mjs` en la portada, Calculadoras, Tu expediente, Calendario y Precios | Sin casos. El falso positivo de la portada («antes del 17.») desapareció con el renglón propio |
| impeccable `detect` a 390 y 1280 px en las mismas cinco rutas | Sin hallazgos |
| `node scripts/cwv.mjs` | Portada: CLS de 0.040 a 0.001, con LCP de 2.04, 2.06 y 2.15 s (antes de 2.06 a 2.50). Calculadoras 1.94 s, Tu expediente 1.90 s, Calendario 1.89 s y Precios 1.98 s, con CLS de 0.000 a 0.002 |
| Peso de Cotejo, gzip | Trozo diferido de 30.0 KB de JavaScript y 9.0 KB de CSS. Literata, de 52.5 a 32.6 KB |

**Qué revisa `test:browser:despacho:v41019`:**

- **Encabezado y anclas,** a 390 px con movimiento y a 1440 px sin él:
  - al bajar, el encabezado se esconde en el teléfono y se queda en 44 px en el escritorio;
  - vuelve al subir;
  - `#herramientas` empieza bajo el encabezado;
  - nada se sale del ancho.
- **Calculadoras a 1440 px:**
  - «64200» se escribe como «64,200»;
  - parpadea la celda que cambió y no la que se quedó igual;
  - la barra enseña «=B1 × 1.5 %»;
  - aparece el aviso del tope;
  - el borde de selección sigue al cursor y resalta su letra y su número.
- **Calculadoras a 390 px, táctil:** las tres pestañas en un renglón, «123,456,789», y sin borde bajo el cursor al tocar.
- **Recibo y palomas,** con y sin movimiento:
  - el recibo cambia en su lugar y sus piezas se acomodan (quietas con movimiento reducido);
  - en Precios, las palomas cargan quietas y se mueven al bajar (quietas con movimiento reducido).
- **Expediente:**
  - fecha y cuenta regresiva;
  - la paloma se traza;
  - al imprimir quedan el previo y la línea del cliente, y se van el encabezado, los documentos, las acciones y el semáforo;
  - el `.ics` del 17 trae `VEVENT`, `DTSTART` y «Pago de ISR e IVA de…».
- **Calendario a 390 px:** la primera obligación baja su `.ics`, y el aviso para lectores de pantalla lo dice.

## Revisión

- **En el navegador de la app:**
  - Calculadoras a 1440 y 390 px, con la fórmula de una celda y el borde bajo el cursor;
  - Tu expediente con fechas vivas, «¿Qué es…?» y la paloma verde;
  - Precios con la cuadrícula;
  - Calendario en el teléfono;
  - el encabezado escondido al bajar.
- **Fallos encontrados y corregidos en el camino:**
  - el CLS de la portada no venía de `ch`, sino del renglón «cuadre antes» con el respaldo;
  - la línea de vista de las palomas tomaba el `scroll-padding-top` y empezaba movida 0.8 px: ahora `view-timeline-inset: 0`;
  - el detalle gris del Calendario se perdía al agregar el botón.
- **Sin comprobar:** Safari, un teléfono real, la impresión en papel y abrir los `.ics` en un calendario.
