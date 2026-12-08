# Estado de V4.10.10 · Brío

7 de diciembre de 2026. Pedido de Ian: la entrega de Brío con la lista fija de V4.10 (`PLAN_V4.8.md`) y las mejoras de la investigación del mismo día (`07_Brio.md`), sin la versión instalable por ahora («Sí, Brío»; «Sin PWA por ahora»). Rama `claude/brio-v4.10.10`, que sale de `main` con V4.12.6.

**Versión:** el paquete pasa a 4.12.7, porque no puede bajar de 4.12.6; la entrega conserva el nombre V4.10.10 del plan (DEC-039).

## Construido

### Selector de tema en el encabezado (DEC-042)

- Flotaba en la esquina inferior derecha:
  - en el teléfono, el botón plegado de V4.12.1 caía encima del disco de la portada;
  - en el escritorio, tapaba la barra de «Natura» en «Ahora mismo».
- Ahora es un botón con la paleta y el color del tema, junto a «Entrar» y «Menú», plegado a cualquier ancho (`components/SelectorTema.jsx`). Las opciones se despliegan debajo; Escape, tocar fuera o elegir lo vuelven a plegar.
- La suite de navegador comprueba en los cinco anchos que el selector queda dentro del encabezado y no toca el círculo del disco ni las celdas del aforo.

### Reserva de clase

Cupo, lista de espera y `.ics` ya existían; se completan:

- **Cupo:** las tarjetas de la portada dicen «5 de 14 lugares libres», como el horario; la ventana de reserva dice «(5 de 14 libres)» y, si está llena, «0 de 14 lugares libres».
- **Lista de espera:** el botón de una clase llena dice «Avísame si se libera», en el horario, la portada y la ventana.
- **Política en una línea**, igual en el horario y en la ventana, armada con las constantes que usa la lógica (`POLITICA_RESERVA` en `lib/reservas.js`): «Reservas hasta 7 días antes · cancela sin costo hasta 2 h antes.»
  - La investigación sugería 4 h de ejemplo; se conserva el límite de 2 h que ya aplicaban las reservas y sus pruebas.
- **Clase en el pase:** el pase del área de socio muestra la próxima clase confirmada (disciplina, cuándo, sucursal, lugar y código). Sin reservas, enlaza al horario.

### Área de socio

- **Pantalla encendida** mientras el pase está a la vista y la membresía activa (`usePantallaEncendida`, de Ladera). Solo se promete donde el navegador lo permite.
- **Vibración corta** (40 ms) al simular la entrada, solo donde el navegador la ofrece (Android). No vibra cada 30 s al renovarse el código: sería molesto en la fila.
- **Visitas del mes:** una fila de discos pequeños, uno por visita, con su día (`visitasDelMes` en `lib/socio.js`). Salen de la semana tipo del perfil de ejemplo más las entradas simuladas. Cada disco rueda a su lugar, uno tras otro; con movimiento reducido aparecen quietos.

### Movimiento

- **Disco con CSS:**
  - gira ligado al desplazamiento con `animation-timeline: view()`, con el mismo recorrido de −60° a 200° que tenía con framer-motion;
  - sin soporte (Firefox) o con movimiento reducido, queda quieto a −18°.
  - Brío ya no importa framer-motion: `Clip.jsx` usa `src/hooks/useMovimientoReducido.js`. La biblioteca sigue llegando con el bloque común `ComercialCTA`, así que el ahorro es de 1.8 KB comprimidos en el código de Brío.
  - El marco de la portada pasó de `overflow: hidden` a `clip`. Con `hidden`, el marco era el contenedor de desplazamiento y el disco no giraba.
- **La barra se carga con el plan** en el primer paso del alta (`components/Barra.jsx`): un disco por lado con Acceso, dos con Club y tres con Total. Los discos entran deslizándose desde fuera.
- **«Ahora mismo»:** la barra de aforo ya tenía su transición de 300 ms; ahora se llena con `transform` y no con `width`, así que el navegador no recalcula la página al cambiar. Igual la barra de pasos del reloj.

### Lista fija de V4.10

| Punto | Resultado |
| --- | --- |
| 1. Ficha de identidad | Ya existía (`FICHA_GIMNASIO.md`); se agregan el selector en el encabezado, la barra del alta, los discos del mes y el giro con CSS |
| 2. Aviso de privacidad | Sin cambios: lo nuevo no guarda datos nuevos (la clase del pase sale de las reservas, las visitas del perfil de ejemplo) |
| 3. «Cotiza un sitio como este» | `ComercialCTA` con `cotizar="brio"`, con pruebas del enlace y del contacto real |
| 4. Respaldos medidos | Entraron en V4.12.5 (doce tramos de anchura para Anybody) |
| 5. Mapa compartido | `components/mapaMotor.js` va sobre `src/lib/mapaBase.js` con el estilo oscuro |
| 6. Variables | 42 colores y 14 radios con nombre en un bloque compartido con las ventanas (`.brio-root, .b-modal`). Ninguna regla lleva un color fijo; los valores no cambiaron |
| 7. Metadatos por ruta | Una descripción por página; la de Inicio es la de la tarjeta al compartir y las fichas de producto usan la de la tienda |
| 8. Sin aclaraciones repetidas | Revisado: cada aviso de ficción habla de algo distinto (aforo, lugares, perfil, mapa). No se quitó ninguno |
| 9. Trazabilidad y puertas | Sección «Brío (V4.10.10)» en `TRAZABILIDAD.md`; puertas en `VALIDACION_V4.10.10.md` |
| 10. Animaciones | Disco con CSS, barra que se carga, discos del mes, panel de temas que se despliega, aforo con `transform`. Todo con versión reducida |
| 11. Transición de tema | No aplica: los temas no cambian la estructura (DEC-025) |
| 12. Estilo de mapa | Corregido, con el mapa base |
| 13. Carga y encimados por tema | Once rutas en Cobalto y en Distrito (ver «Carga») |
| 14. Carga más ligera | Los tres videos pesan 187, 558 y 712 KB, bajo la meta de 800 KB, sin audio. Créditos ya no salta |

### Carga

- **Once rutas en los dos temas,** de 2.00 a 2.56 s; todas con CLS de 0.004 o menos.
- **Portada:**
  - tres mediciones por lado dieron 2.44 a 2.55 s en la rama y 2.46 a 2.59 s en `main`: la diferencia es ruido de medición;
  - el elemento principal es el texto curvo del disco.
- **Créditos:** saltaba 0.124 (también en `main`).
  - Causa: la foto de cada crédito medía 160 px mientras cargaba y, al llegar, el flex la encogía a 100 px; el texto se ensanchaba y la lista subía.
  - Ahora la foto no se encoge, y en el teléfono mide 112 px desde el principio. CLS 0.001.

### Pruebas y documentos

- `tests/v41010-brio.test.jsx`: 15 pruebas de la lista fija, el selector, el movimiento, la reserva y el área de socio. La hora queda fija en el 7/12/2026, así que no dependen del día en que corren.
- `scripts/verify-gimnasio.mjs` comprueba además:
  - el selector sin encimarse con el disco ni el aforo;
  - el giro del disco al desplazarse, y el disco quieto con movimiento reducido;
  - los discos de la barra con Club y con Total;
  - la clase reservada en el pase y los discos del mes.
- Documentos actualizados: `TRAZABILIDAD.md`, `RENDIMIENTO.md`, `FICHA_GIMNASIO.md`, `SEGUIMIENTO.md`, `DECISIONES.md` (DEC-042), `CLAUDE.md`, `README.md` y `CHANGELOG.md`.

## Lo que no entró

- **Versión instalable (PWA)** del pase sin conexión. Necesita `vite-plugin-pwa`, una dependencia nueva, e Ian eligió dejarla para después. Si se hace, el *service worker* debe limitarse a `/gimnasio/socio`.
- **Respaldo medido para Android:** Android no tiene Arial Black ni Arial, así que cae en `sans-serif` sin ajuste, como antes. Medirlo pide Roboto en esta PC.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.10.10.md](VALIDACION_V4.10.10.md)).
- Desplegado en producción: sí, integrado en `main` con el pull request #104 (7/12/2026).

## Pendiente

- **Ian:**
  - abrir el pull request de `claude/brio-v4.10.10`;
  - revisar el selector de tema en el encabezado (DEC-042).
- **Sin comprobar en un teléfono real:**
  - la pantalla encendida y la vibración, probadas con las API simuladas;
  - el giro del disco en Safari de iOS, que ofrece `animation-timeline` desde la versión 26.
- **Siguiente entrega:** Rosales y Vértice (Taller).
