# Seguimiento del proyecto

Resumen vivo de lo hecho, lo decidido y lo planeado, para retomar el proyecto sin releer conversaciones anteriores. Nació del documento de seguimiento que Ian usa para dar instrucciones (5 de diciembre de 2026) y **se actualiza al cerrar cada entrega**.

**Estado:** sitio en la versión 4.12.21 (V4.10.20, portada de Cotejo con celdas), lista en `claude/cotejo-v4.10.20` para que Ian abra el pull request. `main` está en V4.12.20 (#119), publicado · Digital Development Handbook 1.5.0 integrado y 1.6.0 en su rama, a la espera de su pull request (la adopción descrita en `HANDBOOK.md` sigue en 1.3.0).

**Orden de autoridad:**
1. Lo que diga Ian en la conversación.
2. `CLAUDE.md`.
3. Los documentos de `docs/` (este, el plan y las decisiones).
4. El handbook.

## 1. Cómo se trabaja con Claude

Plantilla que Ian puede pegar al abrir una conversación nueva:

```text
Trabajamos en el proyecto CV_y_Portafolio_Web (repositorio NaiCort/CV_y_Portafolio_Web).
Lee CLAUDE.md, docs/SEGUIMIENTO.md, docs/CONTINUAR.md, docs/DECISIONES.md y el
ESTADO_V*.md más reciente de docs/ antes de empezar.
Modo de este pedido: [investigar | proponer | implementar | revisar].
Pedido: [lo que quiero].
Al terminar, dime lo hecho, lo pendiente y lo que no se comprobó.
```

- **Modos:** investigar y revisar no cambian nada; proponer da opciones sin tocar código; implementar cambia, prueba y sube a la rama.
- **«Responde sin realizar cambios»:** solo respuesta.
- **«Continúa con la siguiente entrega del plan»:** se toma la sección 7.
- **Conversaciones separadas:** la del CV y Portafolio es solo para este proyecto. El handbook (`NaiCort/Digital-Development-Handbook`) se trabaja en otra conversación.
- **Cómo informa Claude:** en español y en lenguaje sencillo, lo hecho, lo pendiente y lo no comprobado.

## 2. Qué es el proyecto

El sitio personal de Ian tiene tres partes:
- el CV web en la portada;
- ocho demos interactivas de sitios para negocios ficticios: siete por giro y un showroom inmobiliario (Celosía, V4.12.0);
- un cotizador para pedir un sitio.

Las demos simulan funciones reales (citas, pedidos, reservas, expedientes) sin servidor ni pagos.

| Elemento | Dónde |
| --- | --- |
| Sitio publicado | https://cv-y-portafolio-web.vercel.app (multiples-demos.vercel.app redirige) |
| Repositorio | `NaiCort/CV_y_Portafolio_Web` (antes `Multiples_Demos`) |
| Rama de trabajo de Claude | La que indique la sesión; se reinicia desde `main` cuando su pull request ya se integró |
| Handbook | `NaiCort/Digital-Development-Handbook` 1.3.0; este portafolio es su demo piloto (`examples/cv-y-portafolio-web/`) |
| Repositorio obsoleto | `NaiCort/Digital-Development-Handbook-Claude` (1.1.0), ya integrado; Ian decide archivarlo o borrarlo |
| Planificación maestra | Documento Maestro (fuera del repositorio), V4.9.5; `CLAUDE.md` lo resume |

## 3. Reglas que más se olvidan

Las completas están en `CLAUDE.md`.
- **Flujo:**
  1. rama;
  2. pull request, que abre Ian (Claude no crea pull requests si no se lo piden);
  3. vista previa de Vercel, que Ian revisa en su teléfono Android (Chrome o Edge) y en Edge en su PC;
  4. Ian integra.

  La consola del sitio publicado se revisa en InPrivate. Safari, Firefox e iOS no son pendientes.
- **Numeración:** cada entrega toma el siguiente número consecutivo (DEC-019). Actualiza la versión, `CHANGELOG.md`, `ESTADO_V*.md`, `VALIDACION_V*.md` (con la tabla de puertas G0 a G7) y este documento.
- **Commits:** en inglés, sin acentos ni guion largo, empezando por la versión (`V4.10.9: ...`). Sin identificadores de modelo y sin force push.
- **Comprobaciones:** cada una con su propio código de salida, sin ocultarlo con tuberías:
  - `npm run lint`, `npm run format:check`, `npm test`, `npm run build` y `npm run audit:presupuesto`;
  - al cerrar una versión, las suites de navegador y las auditorías `audit:cwv` y `audit:encimados`, una vez por tema o variante (`DEMO_STORAGE=clave=valor`).
- **Privacidad:**
  - el correo de la cuenta de Ian nunca se envía a servicios externos;
  - el correo de negocio público es el que ya está en el sitio;
  - nunca se piden secretos por chat;
  - no se toca el repositorio rincon-de-imagenes.
- **Política de contenido:** aplicada desde V4.10.4. Para cambiarla, primero «solo en reporte» y probar con `CSP_ESTRICTA=1`.

## 4. Lo construido

| Etapa | Qué quedó |
| --- | --- |
| V4.2 a V4.7 | Las siete demos: Psicólogo, Patio 12 (restaurante), Ladera (café), Brío (gimnasio), Rosales y Vértice (taller), Cotejo (despacho contable) y Revista (Rubor, Prisma y Umbral) |
| V4.8 | CV web en la portada (dirección «Brasa»), prerenderizado al compilar |
| V4.9 | Cotizador en `/cotizador`: catálogo, cálculo con IVA, envío por WhatsApp o correo sin servidor |
| V4.10.1 y V4.10.2 | Investigación de diseño, y Psicólogo como landing de una página con tres temas |
| V4.10.3 | Adopción del handbook: encabezados de seguridad, `/privacidad`, presupuesto de rendimiento en CI y documentos de operación |
| V4.10.4 | Política de contenido completa aplicada |
| V4.10.5 | Psicólogo: velo y vuelta arriba al cambiar de tema, «Respira conmigo», animaciones, mapa sin advertencias, portada de Neblina a tiempo |
| V4.10.6 | Patio 12 con la lista fija; carga más ligera para todas las demos; mapa base compartido |
| V4.10.7 | Un solo handbook (DEC-033) |
| V4.10.8 | Este documento de seguimiento en el repositorio |
| V4.12.0 | Celosía, showroom inmobiliario: torre que gira, pisos, recorrido 360°, plan de pagos y apartado (excepción al orden, DEC-034) |
| V4.12.1 | Entrega común (DEC-038): tarjetas al compartir por demo, selectores de tema plegados en el teléfono, utilidad `.ics` común y sin «CV visual · pronto» |
| V4.10.9 (4.12.2) | Ladera con la lista fija: lo de hoy en la barra, comparar lotes, bolsa para recoger, pantalla encendida en Prepara, cata en el calendario, respaldos medidos y portada de 3.9 a 2.4 s |
| V4.12.3 | React 19.3 y Vercel Speed Insights solo en Vercel (DEC-040); `/privacidad` lo explica |
| V4.12.4 | Speed Insights una sola vez: fuera el componente que agregó Vercel en el pull request #99 |
| V4.12.6 | Rutas con nombre en Speed Insights: cada página con la suya y las de parte variable agrupadas, en lugar de «Unknown» |
| V4.12.5 | Arreglos pequeños: respaldos medidos en Brío (Clases sin el salto de 0.27), texto legible en la Carta de Patio 12, títulos sin saltos en Origen y Planes, Speed Insights sin navegadores automatizados |
| V4.12.8 | Notas para retomar la mejora visual de Celosía (`MEJORA_CELOSIA.md`) y el orden de la vuelta de mejoras (DEC-043) |
| V4.10.13 (4.12.11) | Patio 12: barra de servicio en dos chips y comida en la primera pantalla del teléfono, categorías en chips fijos, filtro «Evitar» con fuentes, líneas de puntos, «Pedir lo mismo», ocasión y `.ics` en la reserva, plato que vuela al pedido y trazo del seguimiento |
| V4.10.12 (4.12.10) | Psicólogo: «Respira conmigo» con dos ritmos documentados (exhalación larga y cuadrada) y aviso de seguridad, cambio de tema en tres tiempos con revelado circular, lámpara de Neblina fuera del párrafo; grano, ondas y retrato 4:3 en Sala, bruma en Neblina, dibujos de línea y marcatexto en la palabra clave en Cuaderno, palomita al confirmar |
| V4.10.11 (4.12.9) | Psicólogo: encabezado que acompaña al bajar (DEC-044), selector en el encabezado, «Agenda» en la primera pantalla del teléfono, cómo se paga en Honorarios, foto de Neblina que se despeja, marcatexto en los títulos de Cuaderno y Respira con curva senoidal |
| V4.10.10 (4.12.7) | Brío con la lista fija: selector de tema en el encabezado, reserva con cupo, aviso y política en una línea, clase en el pase, pantalla encendida, visitas del mes en discos, disco con CSS, mapa compartido y Créditos sin salto |

| Parte | Estado |
| --- | --- |
| CV y cotizador | Cerrados; el cotizador recibe su ajuste final en V4.11 |
| Psicólogo | Entregado en V4.10, integrado; primera de la vuelta de mejoras en V4.10.11 (versión 4.12.9, integrada en #106); V4.10.12 (versión 4.12.10) a la espera de su pull request |
| Patio 12 | Entregado en V4.10.6, integrado (pull request #93); mejora de la vuelta en V4.10.13 (versión 4.12.11), a la espera de su pull request |
| Celosía | Entregada en V4.12.0, integrada y publicada (pull request #96); su mejora visual queda para su turno en la vuelta de mejoras, con todo lo investigado en `MEJORA_CELOSIA.md` |
| Ladera | Entregada en V4.10.9 (versión 4.12.2), integrada (pull request #98) |
| Brío | Entregado en V4.10.10 (versión 4.12.7), integrado (pull request #104) |
| Rosales y Vértice | Segunda vuelta en V4.10.18 (versión 4.12.17), integrada (pull requests #115 y #116) |
| Cotejo | Segunda vuelta en V4.10.19 (versión 4.12.18), integrada (#117) |
| Revista | Cerrada en V4.7.21; falta decidir si lleva «Cotiza un sitio como este» |

## 5. Decisiones que más importan

Todas, con fecha y fuente, en `DECISIONES.md`.
- **DEC-005:** sin aclaraciones repetidas, conservando los avisos de simulación necesarios.
- **DEC-009:** el portafolio se queda en Vercel, y pasa a Vercel Pro antes de recibir solicitudes reales.
- **DEC-019:** numeración consecutiva.
- **DEC-021:** carga más ligera en cada demo.
- **DEC-022 y DEC-023:** prueba automática de la vista previa y Dependabot, descartadas por ahora.
- **DEC-024:** domicilio y revisión legal del aviso, al final de todo.
- **DEC-025:** velo y vuelta arriba al cambiar de tema cuando cambia la estructura (Psicólogo y Taller; Brío no).
- **DEC-027:** más y mejores animaciones en cada demo, con Psicólogo y Patio 12 como modelo.
- **DEC-028:** mapas con el estilo corregido y el motor base compartido.
- **DEC-029 a DEC-032, para V4.11:**
  - el hospedaje de los clientes, explicado para ellos;
  - el dominio siempre es del cliente;
  - plan de mantenimiento web y correo como opciones;
  - un desplegable en lenguaje sencillo en cada opción de «Ajuste».
- **DEC-033:** el handbook es uno solo.
- **DEC-034 a DEC-037:** Celosía como excepción al orden; Photo Sphere Viewer y three, cargados solo al abrir el recorrido; render propio y panoramas CC0; función «Recorrido 360°» propuesta para V4.11.
- **DEC-038:** entrega común V4.12.1 antes de Ladera.
- **DEC-039:** Ladera se llama V4.10.9, pero el paquete pasa a 4.12.2.
- **DEC-040:** Vercel Speed Insights mide la carga con visitantes reales, solo en Vercel; sin Umami.
- **DEC-041:** las imágenes generadas con IA no están prohibidas; primero, fotos reales que ya existen, porque ahorran trabajo y tiempo.

## 6. Lista fija de cada entrega de V4.10

Está detallada en `PLAN_V4.8.md`. Para cada demo pendiente:
1. ficha de identidad;
2. aviso de privacidad de ejemplo, si pide datos;
3. «Cotiza un sitio como este», con pruebas del contacto real y del enlace;
4. tipografías de respaldo medidas;
5. mapa base compartido, si tiene mapa;
6. colores, espacios y radios como variables, comprobados con capturas píxel por píxel;
7. metadatos propios por ruta;
8. sin aclaraciones repetidas ni exceso de patrones vigilados;
9. su matriz de trazabilidad y la tabla G0 a G7;
10. más y mejores animaciones, con su versión reducida;
11. transición con vuelta arriba, si sus temas cambian la estructura;
12. medir carga y textos encimados en cada tema;
13. fotos al tamaño justo, y precarga solo donde ayude.

## 7. Lo que falta, en orden

**La guía detallada para continuar está en [CONTINUAR.md](CONTINUAR.md)** (V4.12.14): lo hecho del 6 al 8 de diciembre, el plan de cada demo que falta con sus técnicas y lo demás pendiente. Las mejoras de las demos van antes que todo lo demás (DEC-046).

1. **Ian:**
   - abrir el pull request de `claude/brio-v4.10.16` y el del Handbook 1.6.0;
   - decidir qué extensiones de Blender se instalan y si se instala su servidor MCP oficial (`MEJORA_CELOSIA.md`, 3.3 y 3.4);
   - probar un enlace de demo en WhatsApp o en el inspector de publicaciones de LinkedIn (las tarjetas de V4.12.1 ya están publicadas);
   - decidir si Brío lleva la versión instalable del pase (PWA, con `vite-plugin-pwa`, dependencia nueva);
   - archivar o borrar `Digital-Development-Handbook-Claude`.
2. **Brío y Taller en un teléfono real:** en Brío, la pantalla encendida, la vibración y el giro del disco en Safari; en el Taller, el encabezado que se esconde, la transición de vista y el tablero.
3. **Vuelta de mejoras, una demo a la vez (DEC-043):** Psicólogo, Patio 12, Ladera, Brío, Rosales y Vértice, Cotejo, Revista, Celosía y, al final, el CV y portafolio.
   - Cada entrega aplica lo investigado el 7/12/2026 para esa demo (estructura, diseño, animación y lo que aporten los sitios de referencia) e incluye **el encabezado que sigue a la pantalla** donde hoy se pierde al bajar: Psicólogo (sus tres temas), Ladera, Brío, Taller, Cotejo y Celosía.
   - La investigación está en `docs/investigacion-2026-12/` desde V4.12.14 (antes solo en `_analisis/Investigacion-mejoras-2026-12-07/` de la carpeta de Ian, donde siguen las capturas): un documento por demo (`04` a `11`, y `02` para el CV), más `13` (encabezado y movimiento), `14` (sitios de referencia) y `15` (herramientas de Blender). Releer el de la demo y los tres comunes antes de empezarla.
   - **Psicólogo:** entregado en V4.10.11 (versión 4.12.9). La portada de Cuaderno sigue sobre 2.5 s en el laboratorio de Edge (2.75 a 3.02 s con la precarga de fuentes), igual que V4.10.5 medida hoy; no es un retroceso (`RENDIMIENTO.md`, V4.10.11). Queda una opción: aligerar Caveat y Literata a los caracteres que usa la demo, con `fonttools` (sin costo, pero hay que instalarlo; Ian decide). Antes, confirmar con Speed Insights si en teléfonos reales `/psicologo` pasa de 2.5 s.
   - **Psicólogo, segunda entrega:** V4.10.12 (versión 4.12.10), respiración con fuente y cambio de tema en tres tiempos (DEC-045), más todo lo que quedaba sin decisión de Ian: texturas, ondas y retrato 4:3 en Sala; bruma en Neblina; dibujos de línea, marcatexto en la palabra clave y nota que se asienta en Cuaderno; palomita al confirmar y anillo de foco. Luego, lo que Ian aprobó: el arco que se abre en Sala, ilustraciones en «Cómo trabajo» junto a las fotos (sin reemplazarlas) y las fuentes de Cuaderno recortadas con `fonttools` (de 101 a 56 KB). Psicólogo queda terminado.
   - **Patio 12:** V4.10.13 (versión 4.12.11), todo lo de la investigación 05 que no necesitaba decisión (`ESTADO_V4.10.13.md`). Las cinco fotos que no coincidían con su plato se reemplazaron con su permiso, y se agregó el modo «Comida corrida» (menú del día de Xalapa y modo dueño en vivo). Quedan para otra vuelta: «Va bien con…», el tiempo estimado por local y el reacomodo de la carta.
   - **Patio 12, tercera entrega:** V4.10.14 (versión 4.12.12), lista en `claude/patio12-fotos` para que Ian abra el pull request. Las fotos de la carta llenan su marco (antes quedaban con franjas), y las cinco mejoras de diseño y movimiento aprobadas: color mientras carga, grano de papel, fotos que se destapan al bajar, reacomodo FLIP y la foto que viaja al diálogo (`ESTADO_V4.10.14.md`).
   - **Patio 12, tercera entrega:** integrada (pull request #109).
   - **Ladera, segunda entrega:** V4.10.15 (versión 4.12.13), lista en `claude/ladera-v4.10.15` para que Ian abra el pull request. Toda la lista de la investigación 17: encabezado e índice fijos, vuelo al pedido, elemento compartido, corte del método con tono opcional, relieve real, fotos de Xalapa, bolsa en Blender y fuentes recortadas (`ESTADO_V4.10.15.md`).
   - **Ladera, segunda entrega:** integrada (pull requests #110 y #111).
   - **Brío, segunda vuelta:** V4.10.16 (versión 4.12.15), lista en `claude/brio-v4.10.16` para que Ian abra el pull request. Encabezado que acompaña, enlaces que vuelven arriba (hook común `useAlInicio`), tipografía cinética, el pase que crece de tarjeta a sección, aforo tipo odómetro, de la clase a la reserva con elemento compartido, vuelo del mapa, imagen divisoria con escala ligada al desplazamiento y Anybody recortada (`ESTADO_V4.10.16.md`).
   - **Brío, segunda vuelta:** integrada (pull request #113).
   - **Brío, tercera vuelta:** V4.10.17 (versión 4.12.16), lista en `claude/brio-v4.10.17` para que Ian abra el pull request. Lo aprobado del análisis de 20 sitios de gimnasios: una página por sucursal, «¿Qué te trae a Brío?», planear la visita con pase de día, quién es quién, planes sin letra chica y para dos, y el próximo evento. Además, el título con sus dos líneas a la par y el disco que se gira a mano (`ESTADO_V4.10.17.md`).
   - **Brío, tercera vuelta:** integrada (pull request #114).
   - **Rosales y Vértice, segunda vuelta:** V4.10.18 (versión 4.12.17), lista en `claude/taller-v4.10.18` para que Ian abra el pull request. La lista del documento 19 («Todas, con A4»): encabezado que acompaña con el selector dentro, cambio de taller con transición de vista, Saira recortada y sin salto, la consulta como inspección digital con registro e impresión, mapa sobre `mapaBase`, tablero que se enciende con colores de ISO 2575 y disco de freno de Blender que gira con el desplazamiento (`ESTADO_V4.10.18.md`). Las siete fotos de los hallazgos se descargaron de Commons con permiso de Ian.
   - **Rosales y Vértice, segunda vuelta:** integrada (pull requests #115 y #116).
   - **Cotejo, segunda vuelta:** V4.10.19 (versión 4.12.18), lista en `claude/cotejo-v4.10.19` para que Ian abra el pull request. La lista del documento 20 («Todas, con A5»): encabezado que acompaña, fechas del expediente que salen del día de hoy, tasas con vigencia y una prueba que avisa cuando vencen, calculadoras como hoja de cálculo (celdas, barra de fórmulas, miles y tope de RESICO), `.ics` por obligación, imprimir el previo, «¿Qué es…?» del 32-D y del buzón, Literata recortada, el título sin salto (CLS de 0.040 a 0.001), cuadrícula de fondo y cinco movimientos (`ESTADO_V4.10.19.md`).
   - **Cotejo, segunda vuelta:** integrada (pull request #117). Vercel la publicó con la fusión de #118.
   - **Limpieza del repositorio:** V4.12.19 (versión 4.12.19), lista en `claude/limpieza-v4.12.19` para que Ian abra el pull request. Ramas fusionadas borradas, código y restos de plantilla sin uso fuera, registros de origen de fotos de `public/` a `docs/registros/`, 160 documentos viejos a `docs/historial/`, un duplicado y la copia vieja de la skill impeccable fuera (`ESTADO_V4.12.19.md`).
   - **Limpieza del repositorio:** integrada (pull request #118).
   - **Investigación general al Handbook:** V4.12.20 (versión 4.12.20), lista en `claude/investigacion-al-handbook-v4.12.20`. Once documentos de giro y los catálogos de herramientas y de Blender pasan al Handbook 1.17.0 (`ESTADO_V4.12.20.md`).
   - **Investigación general al Handbook:** integrada (pull request #119), con el Handbook 1.17.0 (#6).
   - **Cotejo, tercera vuelta:** V4.10.20 (versión 4.12.21), lista en `claude/cotejo-v4.10.20`. La portada combina el libro mayor con la cuadrícula de V4.8.3: celdas palomeadas desde el principio y celdas que se rellenan al pasar el cursor, sin tocar el texto (`ESTADO_V4.10.20.md`).
   - **Siguiente:** Revista (`CONTINUAR.md`, 2.3). Primero el recorrido y la lista; se construye lo que Ian elija.
   - **Después:** Celosía y el CV, con el plan de cada una en `CONTINUAR.md`.
   - **Al final de la vuelta, para todas las demos a la vez** (Ian, 8/12/2026): prerenderizar las rutas de las demos, empezando por `/psicologo` (se estimó entre 0.3 y 0.6 s menos en su portada).
   - **Taller:** la lista fija quedó en V4.10.18, salvo la carga de 2.5 s, que depende del prerender.
   - **Cotejo:** la lista fija y el fondo de cuadrícula quedaron en V4.10.19.
   - **Revista:** decidir si lleva el enlace al cotizador.
   - **Celosía:** todo lo investigado, con las herramientas de Blender, está en `MEJORA_CELOSIA.md`.
4. **V4.11, cotizador final**, después de la vuelta de mejoras (DEC-046):
   - un desplegable explicativo por opción, con una maqueta antes para que Ian apruebe el tono;
   - la pregunta de hospedaje;
   - el dominio del cliente;
   - el plan de mantenimiento y el correo;
   - el precio de la función «Recorrido 360°» (DEC-037);
   - los precios vigentes, confirmados.
5. **Después de V4.11:** versión en inglés, LinkedIn y `npm audit`.
6. **Al final de todo:**
   - domicilio y revisión legal del aviso de privacidad;
   - Vercel Pro antes de recibir solicitudes reales.

## 8. Datos técnicos útiles

- **Herramientas:**
  - React 19, Vite 8 (Rolldown), Vitest con jsdom, Playwright con Chromium, framer-motion y MapLibre con OpenFreeMap;
  - las pruebas de navegador usan `scripts/restaurant-browser.mjs`, con axe y la revisión de desbordes.
- **Portada:**
  - se prerenderiza con `scripts/prerender.mjs`; las demás rutas usan `dist/app.html`;
  - el CV se carga aparte: la portada enlaza su CSS y precarga su código (según el manifiesto, que se borra);
  - la precarga de la foto del CV va primero en la cabecera.
- **Tarjetas al compartir (V4.12.1):** `src/data/compartir.js` es la lista; `scripts/prerender.mjs` escribe `dist/compartir/<id>.html` y comprueba que `vercel.json` tenga las mismas reglas, en el mismo orden. Al cambiar la portada de una demo, volver a capturar su imagen con `npm run compartir:imagenes` (necesita la vista previa).
- **Utilidades comunes (V4.12.1):** `src/lib/ics.js` (calendario), `src/components/BotonCalendario.jsx` y el pliegue de los selectores de tema (`src/components/PliegueTema.jsx` y `src/hooks/usePliegueTema.js`). En las suites, `abrirTemas(page)` despliega el selector antes de elegir un tema.
- **Cargas y precargas:** las cargas perezosas están en `src/rutasDemo.js`. La foto principal se precarga por ruta exacta: Neblina de Psicólogo, Inicio y Conócenos de Patio 12, e Inicio y Visítanos de Ladera. En Ladera la precarga va además en el HTML (`dist/compartir/cafe-inicio.html` y `cafe-visitanos.html`), después de `<meta name="viewport">`.
- **Pantalla encendida (V4.10.9):** `src/hooks/usePantallaEncendida.js` pide `navigator.wakeLock` mientras algo corre y lo vuelve a pedir al regresar a la pestaña; sirve para cualquier temporizador o recorrido guiado.
- **Mapas:** `src/lib/mapaBase.js` (base compartida) y `src/lib/estiloMapa.js` (corrección del estilo).
- **Patio 12:**
  - su estado y su contador llegan con su ruta (`RestauranteRuta.jsx`);
  - las fotos tienen versión de 480 px (`data/fotos.js`).
- **Auditoría de accesibilidad:** espera solo las animaciones de elementos con nombre. Esperar todas las de la página no termina en Ladera, Cotejo y Revista.
- **Celosía:**
  - torre en `public/inmobiliaria/torre/` con sus siluetas en `data/siluetas.json`, renderizada con `scripts/inmobiliaria/torre-blender.py` (en su cabecera, los pasos para publicar las vistas y las siluetas);
  - el visor 360° está en `lib/visor360.js` y baja aparte.
- **En Windows:**
  - `DEMO_BROWSER_CHANNEL=msedge` evita descargar los navegadores de Playwright;
  - `MSYS_NO_PATHCONV=1` evita que Git Bash convierta `/ruta` en una ruta de Windows al pasarla a las auditorías;
  - `format:check` falla solo por CRLF; se comprueba con `--end-of-line auto`.

## 9. Lecciones que no hay que repetir

- **Medir cada tema o variante**, no solo la de entrada.
- **Al quitar algo de una portada, volver a medir:** el elemento principal puede cambiar.
- **No fundir al cargar lo que puede ser el elemento principal;** las fotos hacen su gesto sin cambiar de opacidad.
- **Precargar la foto principal solo donde es lo que más tarda,** y leerla del mismo lugar que la página. La precarga de la foto va antes que las demás.
- **axe mide el contraste con la opacidad del momento:** auditar cuando terminen las animaciones de los elementos animados.
- **Revisar el código de salida de cada comando.**
- **Las páginas perezosas se dibujan después del evento `load`:** en los scripts, esperar al elemento antes de contarlo.
- **Medir el respaldo de cada tipografía sobre la página, no copiarlo de otra demo:** la medida de Archivo era 14 % angosta. Una fuente con eje de anchura necesita su propio respaldo para los textos extendidos, porque Arial no se estira.
- **Las pruebas no deben depender de la fecha:** la de Brío elegía siempre el segundo día, y el 8/12/2026 Rafa no tenía horas libres.
- **Un servidor de vista previa viejo sigue sirviendo la configuración anterior:** antes de probar un cambio en `vite.config.js`, comprobar que el puerto 4173 esté libre.
- **Un `<link rel="preload">` con `imagesizes` va después de `<meta name="viewport">`:** antes, el navegador supone 980 px y precarga la foto más grande.
- **No cargar diferido un bloque que está sobre el pie:** el «Trabajemos juntos» diferido empujó el pie al llegar (CLS 0.16 en Pedido de Ladera).
- **Un marco que se desliza a lo ancho necesita foco** (`tabIndex={0}`, `role="region"` y nombre) para moverlo con el teclado; axe lo marca a 320 px.
- **Un sello o una entrada que cambia de opacidad puede fallar el contraste** si axe lo mide a medio camino: que se mueva sin fundirse.
- **Siluetas que se enciman:** al tocar debe ganar la cara que se ve. Se dibujan al final las más cercanas a la cámara.
- **Las pruebas también leen los documentos:** `v4108-seguimiento` pide «versión X» en este archivo. Después de tocar documentos, volver a correr `npm test` antes del commit (V4.12.4 llegó al pull request sin hacerlo).
- **Un pull request que pasa solo puede fallar junto a otro:** el #99 de Vercel pasó sobre el `main` anterior y rompió el presupuesto al integrarse después del #100.
- **El elemento que marca Lighthouse es el que se mueve, no la causa:** en Clases de Brío marcaba el video, que ya tenía su espacio reservado; lo empujaba un párrafo que cambiaba de renglones al llegar la tipografía. Se encuentra retrasando las fuentes y comparando posiciones.
- **Un detector de contraste puede medir contra el color equivocado de un degradado:** antes de cambiar colores, fotografiar el fondo real detrás del texto (Rubor, V4.12.5).
- **Leer el script de un servicio antes de suponer cómo usa una opción:** Vercel ignora la ruta que devuelve `beforeSend` y ya descartaba los navegadores automatizados por su cuenta (V4.12.6).
- **`overflow: hidden` rompe las animaciones ligadas al desplazamiento:** vuelve al marco un contenedor de desplazamiento, y `animation-timeline: view()` sigue a ese marco, que nunca se mueve. Para recortar sin eso, `overflow: clip` (disco de Brío, V4.10.10).
- **Una imagen dentro de un flex se encoge al llegar** si no tiene `flex-shrink: 0`: mientras carga mide lo que dice su CSS y, al conocer su tamaño, el flex la reduce y mueve lo que está al lado (Créditos de Brío, CLS 0.124).
- **No pedir decenas de rutas al sitio publicado:** después de 34, Vercel respondió con un desafío anti-bots. Las mediciones masivas van contra la vista previa local.
