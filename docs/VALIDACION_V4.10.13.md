# Validación de V4.10.13

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Las suites de navegador y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 547 pruebas en 62 archivos. Nuevas: 12 en `v41013-patio` |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 93.4 KB en la portada y 85.6 KB en las demás rutas, igual que V4.10.12 |
| `npm run test:browser` (`scripts/verify-psicologo.mjs`) | Código 0: 28 de 28 escenarios |
| `npm run test:browser:restaurante` | Código 0: 13 de 13 escenarios, tras el arreglo del desborde a 320 px |
| `npm run test:browser:restaurante:v423` | Código 0: 14 de 14 escenarios. Usa el nombre fijo del chip de local |
| `npm run test:browser:restaurante:v424` | Código 0: 7 de 7 escenarios. Tras cambiar las fotos, otra vez 7 de 7 (incluye el registro de fotos locales y que todas decodifiquen). Nuevo: espera el aterrizaje del vuelo y comprueba que la copia de la foto desaparece |
| `npm run test:browser:restaurante:v425` | Código 0: 9 de 9 escenarios. Elige la categoría con los chips debajo de 1000 px. Una corrida anterior se quedó detenida en el escenario 8 sin error ni captura; repetida sola, pasó entera, y el paso sospechoso (decodificar la foto del chowder) tarda 6 ms. Tras cambiar las cinco fotos: 9 de 9; una corrida anterior terminó con un error de Node antes de cualquier escenario (sin captura de fallo) y, repetida, pasó |
| `npm run audit:encimados` en `/restaurante`, `/carta`, `/locales`, `/conocenos` y `/pedido` | 0 casos en las cinco, en los siete anchos |
| **Comida corrida:** `npm test` | Código 0: 555 pruebas en 63 archivos. Nuevas: 8 en `v41013-comida-corrida` (día de Xalapa y lunes, rotación, apartar y cancelar, modo dueño, página del cliente, cambio en vivo, borrado) |
| **Comida corrida:** `npm run test:browser:restaurante:menu` (nuevo, `scripts/verify-restaurante-menu-dia.mjs`) | Código 0: 4 de 4 escenarios (320, 390 reducido, 1024 y 1280 px). Dueño y cliente en dos pestañas: el «se acabó» llega sin recargar, el apartado aparece en la lista del dueño y «Entregado» vuelve al comprobante. axe y desborde en las dos páginas |
| **Comida corrida:** suites `restaurante`, `v423`, `v424` y `v425` | Código 0: 13, 14, 7 y 9 escenarios, con el enlace nuevo en el menú. La `v425` volvió a quedarse detenida después del escenario del mapa por estados (más de 10 minutos sin avanzar, sin error); se detuvo y, repetida sola, pasó 9 de 9. Es el mismo atasco intermitente de antes, no un efecto de este cambio |
| **Comida corrida:** `audit:encimados` en `/menu-del-dia`, `/menu-del-dia/dueno` y `/locales/xalapa` | 0 casos |
| **Comida corrida:** `npm run audit:presupuesto` y `npm audit` | Código 0: 93.4 y 85.6 KB iniciales, sin cambio (las páginas van con la ruta de Patio 12). 0 vulnerabilidades |
| `npm run audit:cwv`, cuatro corridas alternadas contra V4.10.12 | Inicio: mediana de 2.455 s contra 2.42 s. Carta: 2.06 s contra 2.08 s. CLS 0.000 en todas (`RENDIMIENTO.md`) |

## Revisión

- **El vuelo, con la animación en pausa** cuadro a cuadro a 390 y 1280 px: la copia sale de la foto del diálogo (o, en el teléfono, del botón «Añadir»), sube en arco y aterriza sobre «Pedido», donde el contador salta. Con movimiento reducido no hay copia.
- **Chips de servicio** a 320 y 390 px: el de modalidad se ve completo («Cómo pedir») y el de local se corta con puntos suspensivos; ninguno empuja la página de lado.
- **Seguimiento:** al abrir el panel, lo cumplido está quieto; al avanzar, la línea de la etapa se traza y la palomita entra con rebote.
- **Hoja de contacto de las 45 fotos:** 40 coincidían con su plato. Las otras cinco se reemplazaron con permiso de Ian; las nuevas se revisaron en grande y en la carta a 390 y 1280 px. La prueba `v425` compara cada foto de la carta con su huella vigente (`fotos-origen-patio12.json` (sección v4.10.13) para las sustituidas).
- **Lo que encontró la revisión:**
  - **desborde a 320 px**, que hacía fallar dos suites (un botón tapaba a otro): en Inicio, los dos botones de la portada lado a lado medían 355 px; en la Carta, la lista «Evitar» tenía un ancho mínimo de 160 px dentro de la rejilla de dos columnas (329 px). Ahora los botones bajan de línea debajo de 360 px y la lista se ajusta a su columna. La versión anterior pasaba ambas suites, así que era una regresión de esta entrega;
  - **la revisión de encimados contaba cinco casos falsos en la Carta:** con `content-visibility: auto`, los grupos lejanos miden 1200 px provisionales y sus platos, medidos sin dibujar, parecían salirse sobre el grupo siguiente. Al bajar por la página, ningún grupo visible se desborda (comprobado a 1280 y 320 px). `scripts/encimados.mjs` ahora dibuja todo antes de medir, así que sigue revisando cada plato con su medida real.
- **Comida corrida, capturas a 390 y 1280 px:** pizarrón, elección, comprobante y modo dueño. Se corrigieron el botón de quitar que bajaba de línea, el precio en el teléfono y el aviso de local (`ESTADO_V4.10.13.md`).
- **Sin comprobar en un dispositivo real:** el vuelo en Safari de iOS y en un teléfono lento, y abrir el `.ics` en Calendario de Apple y en Outlook (se comprobó el texto del archivo contra RFC 5545).

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 8/12/2026: «Sí, Patio 12», con todo lo de la investigación 05 que no necesita su decisión. Después, con su visto bueno («Sí, agrégalo»), la comida corrida. Lo que queda para otra vuelta está en `ESTADO_V4.10.13.md` |
| G1 Arquitectura | Aprobado | Todo en el navegador, sin dependencias. El vuelo usa la Web Animations API y no View Transitions, para que el diálogo y la página no compitan por la transición (`INVESTIGACION_PATIO12.md`) |
| G2 Diseño | Aprobado | Ficha actualizada. Letra mínima de 12 px. Nada se mueve solo: el vuelo y el trazo responden a una acción o a un avance del pedido |
| G3 Implementación | Aprobado | Lint, formato, 555 pruebas (547 y 8 de la comida corrida), compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas. El `.ics` se arma en el navegador y no sale de él; el filtro solo agrega `evitar` a la dirección y descarta valores que no conoce |
| G5 Accesibilidad | Aprobado | axe sin fallos en las suites. Los chips tienen nombre fijo que contiene el texto visible (WCAG 2.5.3); las categorías son un grupo con nombre y `aria-pressed`. La copia que vuela está oculta a los lectores de pantalla y el foco vuelve a «Pedido». Con movimiento reducido no hay vuelo ni trazo |
| G6 Rendimiento | Aprobado | Código inicial igual; carga dentro del ruido de la máquina y sin saltos (CLS 0). El vuelo anima solo `transform` y `opacity` |
| G7 Publicación | No ejecutado | Ian abre el pull request |
