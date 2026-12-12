# Trazabilidad: requisito, implementación y prueba

Plantilla TRACEABILITY del Digital Development Handbook (regla GEN-004; adopción en `HANDBOOK.md`). Actualizado el 7/12/2026, en V4.10.9.

**Qué cubre:**
- los requisitos transversales;
- el cotizador;
- Psicólogo, Patio 12 y Ladera, las demos que ya pasaron su entrega de V4.10;
- Celosía (V4.12.0).

Las demás demos ya tienen pruebas (`tests/` y `scripts/verify-*.mjs`). Su matriz se escribe en su entrega de V4.10, junto con sus cambios.

**Estados:**
- **Aprobado:** la prueba corrió y pasó en la versión indicada.
- **No ejecutado:** la prueba existe pero no se corrió en esa versión.
- **Pendiente:** falta la prueba.

## Transversales

| ID | Requisito | Implementación | Prueba | Estado (V4.10.3) |
| --- | --- | --- | --- | --- |
| RF-001 | Toda simulación lo declara (principio rector) | `DemoBanner` en cada demo; textos «simulado» o «de ejemplo» en cada flujo | Suites de navegador: ninguna demo envía peticiones reales (`scripts/restaurant-browser.mjs`, `submissions`) | Aprobado |
| RF-002 | Hay un contacto real con Ian, separado de las acciones del negocio | `ComercialCTA` («Hablemos») y el banner, presentes en cada demo | Patio 12: `tests/v4106-patio.test.jsx` («Hablemos» lleva a WhatsApp). Ladera: `v4109-ladera.test.jsx`. Demás demos: en su entrega de V4.10 | Parcial |
| RF-003 | Cada demo lleva a cotizar «un sitio como este» con su identificador | Prop `cotizar` de `ComercialCTA` | Psicólogo: `themes-routes.test.jsx` y `verify-psicologo.mjs`. Patio 12: `v4106-patio.test.jsx` y `verify-restaurante.mjs`. Ladera: `v4109-ladera.test.jsx`. Demás demos: en su entrega | Parcial |
| RNF-001 | Un solo h1 y metadatos propios por ruta | `usePageMetadata` | Suites de navegador (cuentan los h1) | Aprobado |
| RNF-002 | Accesibilidad automatizada sin fallos (WCAG 2.0 a 2.2 A y AA) | Componentes y fichas | axe en `audit()` de todas las suites | Aprobado |
| RNF-003 | Sin desborde horizontal de 320 a 1440 px | CSS de cada demo | `bounds()` en todas las suites | Aprobado |
| RNF-004 | Movimiento reducido respetado | `MotionConfig reducedMotion="user"` y CSS | Suites con `reducedMotion: "reduce"` en cuatro de cinco anchos | Aprobado |
| RNF-005 | Presupuesto de rendimiento | Carga diferida por ruta; desde V4.10.6, el paquete común sin el estado de Patio 12 ni el código del CV | `npm run audit:presupuesto` (CI), que mide la portada y las demás rutas por separado | Aprobado |
| RNF-006 | Encabezados de seguridad y política de contenido, aplicada desde V4.10.4 | `vercel.json` y su copia en la vista previa (`vite.config.js`) | `tests/v4103-handbook.test.jsx`; las ocho suites con la política aplicada | Aprobado |
| RNF-007 | El sitio real tiene aviso de privacidad | `src/pages/Privacidad.jsx`, enlazado desde el CV y el cotizador | `v4103-handbook.test.jsx`; `verify-cv.mjs` | Aprobado |
| RNF-008 | Sin vulnerabilidades altas en dependencias de producción | `package.json` | `npm audit --omit=dev --audit-level=high` (CI) | Aprobado |

## Cotizador

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-C01 | El precio sale del catálogo: funciones, mínimo, calidad, lanzamiento, IVA, plazo y anticipo | `src/lib/cotizacion.js` | `tests/v49-cotizador-calculo.test.js` | Aprobado |
| RF-C02 | Reglas entre funciones: núcleo, dependencias, exclusiones y cambio de tipo | `cotizacion.js` | `v49-cotizador-calculo.test.js` («reglas entre funciones»); `v49-cotizador.test.jsx` | Aprobado |
| RF-C03 | Desde una demo o su tema, parte de su versión recomendada | `deParametros` y `PUNTOS_DE_PARTIDA` | `v49-cotizador.test.jsx`; `v49-cotizador-calculo.test.js` (`demo=psicologo-sala`) | Aprobado |
| RF-C04 | Cada paso es una entrada del historial y «Atrás» vuelve a donde estaba | `Cotizador.jsx` | `verify-cv.mjs` | Aprobado |
| RF-C05 | El envío pide el nombre y abre WhatsApp o el correo; el sitio no guarda nada | `src/lib/solicitud.js` | `v49-cotizador.test.jsx` («el envío pide el nombre…»); `verify-cv.mjs` | Aprobado |
| RF-C06 | «Vuelve al cotizador» solo aparece si se llegó desde el cotizador | `VolverCotizador.jsx` | `tests/v491-volver-cotizador.test.jsx`; `verify-cv.mjs` | Aprobado |
| RF-C07 | Aviso de privacidad junto al envío | `Cotizador.jsx` (paso «Revisa y envía») | `verify-cv.mjs` visita `/privacidad` | Aprobado |
| RF-C08 | En V4.11, el servidor recalcula el precio y valida los datos | Pendiente (V4.11) | Pendiente | Pendiente |

## Psicólogo (V4.10.2)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-P01 | Agenda con los cinco estados, zona horaria y recordatorio simulado | `components/Agenda.jsx` y `lib/agenda.js` | `verify-psicologo.mjs`; `tests/v4102-agenda.test.js` | Aprobado |
| RF-P02 | Ningún formulario pide datos de salud ni texto libre | `Agenda.jsx` y `Contacto.jsx` | `themes-routes.test.jsx` (sin `textarea` en el contacto) | Aprobado |
| RF-P03 | Ayuda en crisis con teléfonos reales | `piezas.jsx` (`Crisis`) | `themes-routes.test.jsx`; `verify-psicologo.mjs` | Aprobado |
| RF-P04 | Cédula visible y verificable | `piezas.jsx` (`Cedula`) | `themes-routes.test.jsx` | Aprobado |
| RF-P05 | Sin testimonios ni reseñas inventadas (DEC-014) | `piezas.jsx` (`Resenas`) | `verify-psicologo.mjs` («no muestra opiniones inventadas») | Aprobado |
| RF-P06 | Tres temas intercambiables que se recuerdan | `PsicologoApp.jsx` y `themeStorage.js` | `verify-psicologo.mjs` («Cambio de tema y recuerdo»); `themes-routes.test.jsx`; `storage.test.js` | Aprobado |
| RF-P07 | Fotos y tipografías servidas desde el sitio | `public/psicologo/` | `themes-routes.test.jsx`; `verify-psicologo.mjs` | Aprobado |
| RF-P08 | «Respira conmigo» solo corre cuando el visitante lo pide, y su figura nace, crece, se encoge y se apaga con el conteo (DEC-026) | `components/Respira.jsx` | `verify-psicologo.mjs` («Velo, respiración y mapa»); `tests/v4105-psicologo.test.jsx` | Aprobado |
| RF-P09 | Al cambiar de tema, la página vuelve arriba; con movimiento, a través de un velo con el nombre del tema (DEC-025) | `PsicologoApp.jsx` (`useCambioDeTema`) | `verify-psicologo.mjs` («Cambio de tema y recuerdo» y «Velo, respiración y mapa»); `v4105-psicologo.test.jsx` | Aprobado |
| RNF-P01 | El mapa del consultorio no deja advertencias en la consola (DEC-028) | `src/lib/estiloMapa.js` y `components/mapaMotor.js` | `verify-psicologo.mjs`; `v4105-psicologo.test.jsx` | Aprobado |
| RNF-P02 | La portada de cada tema carga en 2.5 s o menos (laboratorio de `RENDIMIENTO.md`) | `portadas.js` (tamaños de la foto, precarga de la foto de Neblina y de las fuentes de Cuaderno); `psicologo.css` (título y párrafo de entrada sin fundido) | `npm run audit:cwv` por tema (V4.10.5 y V4.10.11); `v4105-psicologo.test.jsx` (la precarga pide la misma foto que dibuja el tema); `v41011-psicologo.test.jsx` (las mismas fuentes de `@font-face`) | Parcial: en el laboratorio de Edge, Cuaderno mide 2.75 a 3.02 s, como V4.10.5 medida el mismo día (`RENDIMIENTO.md`, V4.10.11) |
| RF-P10 | El encabezado acompaña al bajar; en el teléfono se esconde al bajar y vuelve al subir, y nunca con el menú abierto o el foco dentro (DEC-044) | `src/hooks/useEncabezadoAlBajar.js`; `piezas.jsx` (`Cabecera`); `psicologo.css` | `v41011-psicologo.test.jsx`; `verify-psicologo.mjs` («Cabecera que acompaña» y «Cabecera en el teléfono») | Aprobado |
| RF-P11 | Las anclas dejan el título visible y el menú marca la sección que se lee | `scroll-padding-top` en `psicologo.css`; `useSeccionActiva` en `piezas.jsx` | `verify-psicologo.mjs` (Honorarios y Preguntas) | Aprobado |
| RF-P12 | El selector de tema está en el encabezado y la acción principal se ve en la primera pantalla del teléfono | `components/SelectorTema.jsx`; `piezas.jsx` (`Cabecera`) | `v41011-psicologo.test.jsx`; `verify-psicologo.mjs` | Aprobado |
| RF-P14 | «Respira conmigo» ofrece dos ritmos con fuente (exhalación larga y cuadrada), dice cuándo sostener y avisa que no se fuerce (DEC-045) | `components/Respira.jsx`; `psicologo.css` (`.p-respira-ritmos`, fases `sostiene` y `pausa`) | `v41012-psicologo.test.jsx`; `verify-psicologo.mjs` («Velo, respiración y mapa») | Cumplido |
| RF-P15 | El cambio de tema se abre desde la paleta, deja leer el nombre y se despide según el tema; con movimiento reducido no hay velo | `PsicologoApp.jsx` (`useCambioDeTema`); `SelectorTema.jsx`; `psicologo.css` (`.psi-velo`) | `v41012-psicologo.test.jsx`; `verify-psicologo.mjs` (fases y origen del círculo); `v4105-psicologo.test.jsx` (sin velo) | Cumplido |
| RF-P16 | Cada tema suma su textura y su movimiento al entrar (grano y ondas en Sala, bruma en Neblina, dibujos de línea y marcatexto en la palabra clave en Cuaderno), todo con versión quieta | `psicologo.css`; `components/Dibujo.jsx`; `piezas.jsx` (`Seccion` con `dibujo`); `temas/Cuaderno.jsx` | `v41012-psicologo.test.jsx`; `verify-psicologo.mjs` («Subrayado de Cuaderno al entrar», con y sin movimiento reducido); `audit:encimados` | Cumplido |
| RF-P17 | Sala abre el arco del retrato al bajar, y Sala y Neblina ilustran los pasos de «Cómo trabajo» junto a las fotos de personas, sin reemplazarlas; todo con versión quieta | `psicologo.css` (`p-arco-abre`, `.p-ilus`); `components/Dibujo.jsx`; `components/secciones.jsx` (`Enfoque`) | `v41012-psicologo.test.jsx`; `verify-psicologo.mjs` («Arco e ilustraciones de Sala», con y sin movimiento reducido); `audit:encimados` | Cumplido |
| RF-P18 | Las fuentes de Cuaderno se sirven recortadas al español (Literata de 400 a 700, Caveat sin alternativas contextuales), con la misma licencia y los mismos respaldos | `public/psicologo/fuentes/`; `psicologo.css` (`@font-face`) | `v41012-psicologo.test.jsx`; `audit:cwv` | Cumplido |
| RF-P13 | El movimiento al bajar (foto de Neblina, marcatexto de Cuaderno) tiene versión reducida | `psicologo.css` (`animation-timeline: view()` y `.p-visto`) | `verify-psicologo.mjs` («Movimiento al bajar» y «Subrayado de Cuaderno al entrar», con y sin movimiento reducido) | Aprobado |

## Patio 12 (V4.10.6)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-R01 | Carta con personalización, carrito y pedido simulado | `pages/Carta.jsx`, `components/ItemPicker.jsx`, `components/OrderFlow.jsx` | `tests/restaurant*.test.jsx`; `verify-restaurante.mjs` y `verify-restaurante-v424.mjs` | Aprobado |
| RF-R02 | Locales con mapa bajo demanda, filtros por país y estado, y ficha de cada local | `pages/Locales.jsx`, `pages/LocalDetalle.jsx`, `components/DemoMap.jsx` | `restaurant-v425.test.jsx`; `verify-restaurante-v425.mjs` | Aprobado |
| RF-R03 | Espera de mesa, seguimiento y contador que conservan la visita al salir y volver | `RestauranteRuta.jsx`, `state/`, `components/FloatingTimer.jsx` | `restaurant-v422.test.jsx` y `restaurant-v423.test.jsx`; `verify-restaurante.mjs` y `verify-restaurante-v423.mjs` | Aprobado |
| RF-R04 | Aviso de privacidad de ejemplo: qué guarda, qué pediría un restaurante real y borrado | `components/Privacidad.jsx` | `v4106-patio.test.jsx`; `verify-restaurante.mjs` (escenario V4.10.6) | Aprobado |
| RF-R05 | Sin etiquetas en mayúsculas sobre los títulos ni numeración decorativa (pendiente 4, Guía v1.1) | Páginas y `components/LocationCard.jsx` | `v4106-patio.test.jsx`; `verify-restaurante.mjs` | Aprobado |
| RF-R06 | En el teléfono, la comida aparece en la primera pantalla: barra de servicio en dos chips con nombre fijo, perfil y seguimiento en el menú | `RestauranteApp.jsx` (`.r-service-chips`); `restaurante.css` | `v41013-patio.test.jsx`; `verify-restaurante.mjs` y `verify-restaurante-v423.mjs` | Aprobado |
| RF-R07 | La carta se filtra por categoría con chips fijos y por alérgeno («Evitar»), con aviso de contacto cruzado y sus fuentes (DEC-045) | `pages/Carta.jsx`; `docs/INVESTIGACION_PATIO12.md` | `v41013-patio.test.jsx`; `verify-restaurante-v425.mjs` | Aprobado |
| RF-R08 | «Pedir lo mismo» repite el último pedido terminado del perfil de ejemplo con lo disponible en el local | `pages/Inicio.jsx`; `RestauranteApp.jsx` (`repeatLast`) | `v41013-patio.test.jsx` | Aprobado |
| RF-R09 | La reserva admite una ocasión y se agrega al calendario con la hora del local | `components/TableReservation.jsx`; `data/reservation.js` (`instantInZone`) | `v41013-patio.test.jsx` | Aprobado |
| RF-R10 | El plato vuela al pedido y el seguimiento traza sus etapas, con versión reducida | `components/vuelo.js`; `components/TrackingPanel.jsx`; `restaurante.css` | `v41013-patio.test.jsx`; `verify-restaurante-v424.mjs` | Aprobado |
| RF-R11 | Comida corrida de Xalapa: menú del día a precio fijo que rota por día (lunes muestra el martes), apartado para llevar o para una hora, y modo dueño simulado cuyo «se acabó» llega en vivo a otra pestaña | `data/menuDelDia.js`; `hooks/useMenuDelDia.js`; `pages/MenuDelDia.jsx`; `pages/MenuDueno.jsx` | `v41013-comida-corrida.test.jsx`; `verify-restaurante-menu-dia.mjs` | Aprobado |
| RF-R12 | La carta se mueve como servida: color de cada foto mientras carga, grano de papel, fotos que se destapan al bajar, reacomodo al filtrar y la foto que viaja de la tarjeta al diálogo; nada se mueve con movimiento reducido | `data/fotos.js` (`COLORES`); `hooks/useReacomodo.js`; `components/fotoCompartida.js`; `restaurante.css` | `v41014-patio.test.jsx`; `verify-restaurante-v41014.mjs` | Aprobado |
| RNF-R01 | El estado de Patio 12 y su contador no se descargan en las demás rutas (DEC-021) | `RestauranteRuta.jsx` | `v4106-patio.test.jsx`; `npm run audit:presupuesto` | Aprobado |
| RNF-R02 | Mapas sin advertencias en la consola (DEC-028) | `src/lib/mapaBase.js` y `components/mapEngine.js` | `verify-restaurante.mjs` (escenario V4.10.6) | Aprobado |
| RNF-R03 | Fotos en el tamaño justo, cada archivo con su registro y su huella | `data/fotos.js`; `docs/registros/fotos-origen-patio12.json` (sección v4.10.6) | `v4106-patio.test.jsx` | Aprobado |
| RNF-R04 | Cada página carga en 2.5 s o menos (laboratorio de `RENDIMIENTO.md`) | `portada.js` (precargas), `data/fotos.js` | `npm run audit:cwv` por página (V4.10.6); `v4106-patio.test.jsx` (precargas) | Aprobado |
| RNF-R05 | Metadatos propios por página | `RestauranteApp.jsx` (`usePageMetadata`) | `v4106-patio.test.jsx` | Aprobado |
| RNF-R06 | Movimiento con su versión reducida; el título y la foto principal no se funden al cargar | `restaurante.css` (movimiento de V4.10.6) y `useEntradas` | `verify-restaurante.mjs` (escenario V4.10.6 y anchos con movimiento reducido) | Aprobado |

## Celosía (V4.12.0)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-I01 | La torre gira al arrastrar, con botones y con un control deslizante; nunca gira sola | `components/Torre.jsx` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` (arrastre con ratón desde 1024 px) | Aprobado |
| RF-I02 | Cada piso se señala y se elige sobre la imagen o desde la lista | `components/Torre.jsx` (siluetas ordenadas por cercanía a la cámara), `data/siluetas.json`, `pages/Inicio.jsx` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` (toque sobre el piso 8) | Aprobado |
| RF-I03 | Plano de cada piso con el estado de sus departamentos y un piso inexistente vuelve a la torre | `components/PlanoPiso.jsx`, `pages/Piso.jsx` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` | Aprobado |
| RF-I04 | Inventario estable, con al menos un departamento disponible por piso | `lib/inventario.js` | `v4120-inmobiliaria.test.jsx` | Aprobado |
| RF-I05 | Recorrido 360° con cambio de cuarto, y la imagen plana si no hay WebGL | `components/Recorrido360.jsx`, `lib/visor360.js`, `data/torre.js` (`CUARTOS`) | `v4120-inmobiliaria.test.jsx` (sin WebGL); `verify-inmobiliaria.mjs` (con la política de contenido aplicada) | Aprobado |
| RF-I06 | Plan de pagos cuyas partes suman exacto el precio final | `lib/pagos.js`, `components/PlanPagos.jsx` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` (contado de 5B) | Aprobado |
| RF-I07 | Apartado simulado en cinco estados, guardado solo en el navegador; un vendido no se aparta | `components/Apartar.jsx`, `lib/inventario.js` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` | Aprobado |
| RF-I08 | Visita a la sala de ventas: pide hora, se agenda y se cancela | `components/Visita.jsx`, `lib/visita.js` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` | Aprobado |
| RF-I09 | Contacto real y «Cotiza un sitio como este» con el identificador `celosia` | `InmobiliariaApp.jsx` (`ComercialCTA`), `data/catalogo.js` | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` | Aprobado |
| RNF-I01 | El visor 360° baja solo al abrir el recorrido y tiene su propio presupuesto | Importación dinámica de `lib/visor360.js`; `scripts/presupuesto.mjs` | `npm run audit:presupuesto` | Aprobado |
| RNF-I02 | Cada imagen registrada con origen, licencia y huella | `public/inmobiliaria/medios-origen.json`, `pages/Creditos.jsx` | `v4120-inmobiliaria.test.jsx` | Aprobado |
| RNF-I03 | Carga en 2.5 s o menos y sin saltos al llegar la tipografía | `inmobiliaria.css` (respaldos medidos, uno ancho para los títulos) | `npm run audit:cwv` por ruta (V4.12.0) | Aprobado |
| RNF-I04 | Metadatos propios por ruta y un solo h1 | `InmobiliariaApp.jsx` (`usePageMetadata`) | `v4120-inmobiliaria.test.jsx`; `verify-inmobiliaria.mjs` | Aprobado |
| RNF-I05 | Movimiento con su versión reducida | `inmobiliaria.css` (`cel-entrar`, `cel-fundido`); el recorrido cambia de cuarto sin transición | `verify-inmobiliaria.mjs` (cuatro anchos con movimiento reducido) | Aprobado |

## Ladera (V4.10.9)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-L01 | Carta con personalización, pedido simulado con seguimiento y número que se sella al quedar listo | `pages/Carta.jsx`, `components/ItemPanel.jsx`, `pages/Pedido.jsx` (`.l-ticket.is-sellado`) | `cafe.test.jsx`, `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RF-L02 | «Lo de hoy en la barra»: la etiqueta de la foto abre la ficha corta del lote y lleva a pedirlo en V60 con el lote elegido | `components/HoyEnBarra.jsx`, `pages/Inicio.jsx` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RF-L03 | Comparar dos lotes lado a lado, con diferencias que salen de los datos y sin comparar un lote consigo mismo | `components/CompararLotes.jsx`, `lib/comparar.js` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RF-L04 | Bolsa para recoger: suscripción simulada en cinco estados, con pausar y cancelar junto a ella; fechas de recogida en sábado | `components/BolsaRecoger.jsx`, `state/bolsa.js` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RF-L05 | Temporizador de Prepara en casa que mantiene la pantalla encendida donde el navegador lo permite | `components/BrewTimer.jsx`, `src/hooks/usePantallaEncendida.js` | `v4109-ladera.test.jsx` (con y sin soporte) | Aprobado |
| RF-L06 | La cata apartada se agrega al calendario, en la hora del local y sin el nombre de quien aparta | `state/cata.js` (`eventoDeCata`), `pages/Visitanos.jsx`, `src/components/BotonCalendario.jsx` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` (descarga) | Aprobado |
| RF-L07 | Aviso de privacidad de ejemplo que nombra lo que se guarda, y borrado de todo, la bolsa incluida | `components/Privacidad.jsx`, `CafeApp.jsx` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RF-L08 | Contacto real y «Cotiza un sitio como este» con el identificador `ladera` | `CafeApp.jsx` (`ComercialCTA`), `data/catalogo.js` | `v4109-ladera.test.jsx` | Aprobado |
| RNF-L01 | Cada página carga en 2.5 s o menos, sin saltos al llegar la tipografía | `cafe.css` (respaldos medidos por peso y anchura), `portada.js`, precarga en el HTML de Inicio y Visítanos | `npm run audit:cwv` por ruta (V4.10.9); `v4109-ladera.test.jsx` (precargas y reglas de Vercel) | Aprobado |
| RNF-L02 | Fotos en el tamaño justo, cada archivo con su registro y su huella | `data/fotos.js`; `docs/registros/fotos-origen-ladera.json` | `v4109-ladera.test.jsx` | Aprobado |
| RNF-L03 | Colores, sombras y radios como variables, compartidas con las ventanas | `cafe.css` (`.ladera-root, .ladera-modal`) | `v4109-ladera.test.jsx` | Aprobado |
| RNF-L04 | Metadatos propios por ruta y un solo h1 | `CafeApp.jsx` (`DESCRIPTIONS`) | `v4109-ladera.test.jsx`; `verify-cafe.mjs` | Aprobado |
| RNF-L05 | Movimiento ligado al desplazamiento con su versión reducida y su respaldo; la foto principal no se funde | `cafe.css` (`l-franja`, `l-trazo`, `l-sello`, `l-asentar`), `components/ContourMap.jsx` | `v4109-ladera.test.jsx`; `verify-cafe.mjs` (cuatro anchos con movimiento reducido) | Aprobado |
| RNF-L06 | Sin aclaraciones repetidas (DEC-005), conservando el aviso de café ficticio | `pages/Inicio.jsx`, `data/local.js`, `pages/Visitanos.jsx` | `v4109-ladera.test.jsx` | Aprobado |
| RNF-L07 | Sin textos encimados de 320 a 1440 px | `pages/Creditos.jsx`, `cafe.css` | `npm run audit:encimados` en las siete rutas (V4.10.9) | Aprobado |
| RF-L08 | V4.10.15: encabezado que acompaña e índice de la carta que marca la sección visible; vuelo al pedido; la etiqueta del lote crece hasta su ficha y el relieve viaja de Inicio a Origen; nada vuela con movimiento reducido | `CafeApp.jsx`, `src/hooks/useSeccionVisible.js`, `components/vuelo.js`, `components/fichaCompartida.js` | `verify-cafe-v41015.mjs` | Aprobado |
| RF-L09 | V4.10.15: relieve real cerca de cada pueblo, con la curva del lote a su altitud, y mapa de la región; fuente citada y finca ficticia | `scripts/relieves-ladera.py`, `data/relieves/`, `components/ContourMap.jsx`, `components/MapaOrigen.jsx` | `cafe.test.jsx`; `verify-cafe-v41015.mjs` | Aprobado |
| RF-L10 | V4.10.15: el corte del método sigue al temporizador y un tono opcional, apagado de inicio, marca cada paso | `components/CortePreparacion.jsx`, `state/guia.js` (`curvaPreparacion`), `components/sonido.js` | `v41015-ladera.test.jsx`; `verify-cafe-v41015.mjs` | Aprobado |
| RNF-L08 | V4.10.15: fuentes recortadas a lo que usa Ladera y bolsa renderizada ligera, una por lote | `public/cafe/*-ladera.woff2`, `public/cafe/bolsa/`, `scripts/bolsa-ladera*.py` | `v41015-ladera.test.jsx`; `verify-cafe-v41015.mjs` | Aprobado |

## Cotejo (V4.10.20)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-D06 | La portada es una hoja de cálculo con celdas palomeadas desde el principio, más alrededor del título | `components/LibroMayor.jsx`, `lib/celdas.js` (`rejilla`, `marcasIniciales`), `despacho.css` (`.d-libro`) | `v41020-cotejo.test.jsx`; `verify-cotejo-v41020.mjs` | Aprobado |
| RF-D07 | Con el mouse, las celdas cercanas se rellenan con una paloma y se borran a los 4 s; nada de color sobre el título, la bajada ni los botones; en el teléfono no hay relleno; con movimiento reducido, sin trazo | `components/LibroMayor.jsx`, `lib/celdas.js` (`excluidas`, `cercanas`) | `v41020-cotejo.test.jsx`; `verify-cotejo-v41020.mjs` | Aprobado |

## Cotejo (V4.10.19)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-D01 | Encabezado que acompaña, oculto al bajar en el teléfono; los enlaces vuelven al inicio de su página; anclas bajo el encabezado (DEC-044) | `DespachoApp.jsx`, `despacho.css` (`.d-cab-borde`, `scroll-padding-top`) | `v41019-cotejo.test.jsx`; `verify-cotejo-v41019.mjs` | Aprobado |
| RF-D02 | Las fechas del expediente salen del día de hoy, con el 17 o el siguiente día hábil, cuenta regresiva y aviso «Ejemplo al…» después del 17 | `lib/expediente.js` (`ciclo`), `lib/calendario.js` (`habil`), `pages/ExpedientePagina.jsx`, `components/Expediente.jsx` | `v41019-cotejo.test.jsx` (730 días); `verify-cotejo-v41019.mjs` | Aprobado |
| RF-D03 | Tasas en un solo archivo, con vigencia visible y una prueba que falla al vencer (DEC-045) | `data/tasas.js`, `lib/calculos.js`, `pages/Calculadoras.jsx` | `v41019-cotejo.test.jsx` | Aprobado; actualizar en febrero de 2027 |
| RF-D04 | Calculadoras como hoja de cálculo: celdas, barra de fórmulas, miles al escribir, «1e6» y aviso del tope de RESICO (LISR art. 113-E) | `pages/Calculadoras.jsx`, `lib/formato.js` (`formatoMiles`) | `v41019-cotejo.test.jsx`; `verify-cotejo-v41019.mjs` | Aprobado |
| RF-D05 | Buzón revisado y «¿Qué es…?» del 32-D y del buzón con fuente; imprimir solo el previo; el vencimiento y cada obligación al calendario | `pages/ExpedientePagina.jsx`, `pages/Calendario.jsx`, `src/lib/ics.js`, `INVESTIGACION_DESPACHO.md` §3 | `v41019-cotejo.test.jsx`; `verify-cotejo-v41019.mjs` (impresión y descargas) | Aprobado |
| RNF-D01 | Portada sin saltos al llegar Literata, con Literata recortada | `despacho.css` (títulos en `em`, «antes del 17.» en su renglón), `public/despacho/literata-cotejo.woff2` | `v41019-cotejo.test.jsx`; `audit:cwv` (CLS de 0.040 a 0.001) | Aprobado |
| RNF-D02 | Movimiento de 200 a 300 ms con su versión reducida: recibo con FLIP, paloma trazada, palomas con el desplazamiento, celdas que parpadean y borde bajo el cursor solo en el escritorio | `hooks/useRecompone.js`, `components/Paloma.jsx`, `components/FondoHoja.jsx`, `despacho.css` | `v41019-cotejo.test.jsx`; `verify-cotejo-v41019.mjs` (con y sin movimiento) | Aprobado |

## Rosales y Vértice (V4.10.18)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-T01 | Encabezado que acompaña, oculto al bajar en el teléfono, con el selector de taller dentro; los enlaces vuelven al inicio de su página (DEC-042 y DEC-044) | `TallerApp.jsx`, `components/SelectorTema.jsx`, `taller.css` (`.t-cab-borde`) | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado |
| RF-T02 | Cambiar de taller regresa arriba con una transición de vista del nombre; directo con movimiento reducido (DEC-025) | `TallerApp.jsx` (`cambiarCon`), `taller.css` (`t-marca`) | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado |
| RF-T03 | La orden es una inspección digital: registro con hora y firma, lo revisado que está bien, hoja para imprimir y enlace desde Mi garaje | `lib/orden.js` (`registroDe`), `pages/Consulta.jsx`, `pages/Garaje.jsx`, `data/talleres.js` | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado, con una foto por hallazgo (salvo los bujes de Vértice) |
| RF-T04 | El tablero se enciende una vez y los testigos «Detente» parpadean dos veces y se apagan (solo el elegido queda encendido), con colores de ISO 2575 citados (DEC-045) | `components/Testigos.jsx`, `INVESTIGACION_TALLER.md` §8 | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado |
| RF-T05 | Mapa sobre el mapa base compartido, sin avisos en la consola | `components/mapaMotor.js`, `src/lib/estiloMapa.js` | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado |
| RF-T06 | «Cotiza un sitio como este» con el identificador `taller` y contacto real | `TallerApp.jsx` (`ComercialCTA`) | `v41018-taller.test.jsx` | Aprobado |
| RNF-T01 | Portada en 2.5 s o menos, sin saltos al llegar la tipografía | `public/taller/saira-taller.woff2`, `taller.css` (respaldos medidos), `portada.js` | `npm run audit:cwv` intercalado con `main` | CLS aprobado (0.002); carga de 2.5 a 2.7 s, pendiente del prerender |
| RNF-T02 | Movimiento con su versión reducida; el disco de freno baja solo en pantallas anchas y al acercarse | `taller.css`, `components/DiscoFreno.jsx` | `v41018-taller.test.jsx`; `verify-taller-v41018.mjs` | Aprobado |

## Brío (V4.10.10)

| ID | Requisito | Implementación | Prueba | Estado |
| --- | --- | --- | --- | --- |
| RF-B01 | Selector de tema en el encabezado, plegado, sin encimarse con el disco ni con el aforo (DEC-042) | `components/SelectorTema.jsx`, `GimnasioApp.jsx`, `gimnasio.css` (`.b-temas`) | `v41010-brio.test.jsx`, `v4121-pliegue.test.jsx`; `verify-gimnasio.mjs` (cinco anchos) | Aprobado |
| RF-B02 | Reserva con cupo visible, «Avísame si se libera» en clases llenas y la política en una línea, igual en el horario y en la ventana | `lib/reservas.js` (`POLITICA_RESERVA`), `pages/Clases.jsx`, `pages/Inicio.jsx`, `components/ReservaPanel.jsx` | `v41010-brio.test.jsx`, `gimnasio-clases.test.jsx` | Aprobado |
| RF-B03 | La reserva confirmada se agrega al calendario y aparece en el pase del socio | `lib/calendario.js`, `lib/socio.js` (`proximaReserva`), `pages/Socio.jsx` | `v41010-brio.test.jsx`; `verify-gimnasio.mjs` (descarga y pase) | Aprobado |
| RF-B04 | Pantalla encendida con el pase a la vista y vibración corta al simular la entrada, solo donde el navegador lo permite | `src/hooks/usePantallaEncendida.js`, `pages/Socio.jsx` | `v41010-brio.test.jsx` (con y sin la API) | Aprobado |
| RF-B05 | Visitas del mes como una fila de discos, una por visita | `lib/socio.js` (`visitasDelMes`), `pages/Socio.jsx` | `v41010-brio.test.jsx`; `verify-gimnasio.mjs` | Aprobado |
| RF-B06 | Contacto real y «Cotiza un sitio como este» con el identificador `brio` | `GimnasioApp.jsx` (`ComercialCTA`), `data/catalogo.js` | `v41010-brio.test.jsx` | Aprobado |
| RNF-B01 | Cada página carga en 2.5 s o menos en los dos temas, sin saltos | `gimnasio.css` (respaldos de V4.12.5; fotos de Créditos que no se encogen) | `npm run audit:cwv` por ruta y tema (V4.10.10) | Aprobado; la portada queda en 2.44 a 2.56 s, como en `main` |
| RNF-B02 | Mapa sobre el motor compartido, con el estilo corregido | `components/mapaMotor.js`, `src/lib/mapaBase.js` | `v41010-brio.test.jsx` | Aprobado |
| RNF-B03 | Colores y radios como variables, compartidas con las ventanas | `gimnasio.css` (`.brio-root, .b-modal`) | `v41010-brio.test.jsx` | Aprobado |
| RNF-B04 | Metadatos propios por ruta y un solo h1 | `GimnasioApp.jsx` (`DESCRIPCIONES`) | `v41010-brio.test.jsx`; `verify-gimnasio.mjs` | Aprobado |
| RNF-B05 | Movimiento con su versión reducida: disco con CSS, barra del alta, discos del mes, aforo con `transform` | `components/Disco.jsx`, `components/Barra.jsx`, `gimnasio.css` | `v41010-brio.test.jsx`; `verify-gimnasio.mjs` (giro a 1440 px, quieto en los demás anchos) | Aprobado |
| RNF-B06 | Videos de clase de 800 KB o menos, sin audio | `public/gimnasio/videos/` | ffprobe (V4.10.10): 187, 558 y 712 KB | Aprobado |
| RF-B07 | V4.10.16: encabezado que acompaña, con «Reservar clase» a la mano; oculto al bajar en el teléfono; los enlaces vuelven al inicio de su página; anclas y ventanas bajo el encabezado | `GimnasioApp.jsx`, `src/hooks/useAlInicio.js`, `gimnasio.css` (`.b-header-bar`) | `v41016-brio.test.jsx`; `verify-gimnasio-v41016.mjs` | Aprobado |
| RF-B08 | V4.10.16: aforo tipo odómetro, con la cifra entera como texto | `components/Odometro.jsx`, `pages/Inicio.jsx` | `v41016-brio.test.jsx`; `verify-gimnasio-v41016.mjs` (reloj simulado) | Aprobado |
| RF-B09 | V4.10.16: de la clase a la reserva con elemento compartido, en Clases y desde Inicio; nada viaja con movimiento reducido | `components/reservaCompartida.js`, `pages/Clases.jsx`, `pages/Inicio.jsx` | `v41016-brio.test.jsx`; `verify-gimnasio-v41016.mjs` | Aprobado |
| RNF-B07 | V4.10.16: tipografía cinética y pase que crece solo con CSS, sin CLS nuevo y quietos con movimiento reducido | `gimnasio.css` (`b-comprime`, `b-pase-crece`) | `verify-gimnasio-v41016.mjs`; `audit:cwv` (CLS 0.004, como `main`) | Aprobado |
| RF-B10 | V4.10.16: imagen divisoria a todo lo ancho que pasa de escala 1.2 a 1 al entrar, quieta con movimiento reducido, con registro de origen y crédito | `pages/Inicio.jsx`, `gimnasio.css` (`.b-divisoria`, `b-acerca`), `public/gimnasio/fotos/mancuernas-*.webp`, `medios-origen.json` | `v41016-brio.test.jsx`; `verify-gimnasio-v41016.mjs` | Aprobado |
| RNF-B08 | V4.10.16: Anybody recortada con todo el eje de anchura | `public/gimnasio/anybody-es.woff2` | `v41016-brio.test.jsx`; `verify-gimnasio-v41016.mjs` | Aprobado |
| RF-B11 | V4.10.17: una página por sucursal con estado ahora, semana, espacios, clases y coaches de la sede, precios, cómo llegar y cercanas; el nombre viaja desde la lista | `pages/Sucursal.jsx`, `data/espacios.js`, `data/sucursales.js` (`cercanas`), `lib/aforo.js` (`estadoAhora`), `reservaCompartida.js` (`viajarCon`) | `v41017-brio.test.jsx`; `verify-gimnasio-v41017.mjs` | Aprobado |
| RF-B12 | V4.10.17: «¿Qué te trae a Brío?», planear la visita sin datos personales con pase de día, quién es quién, planes para dos sin letra chica y el próximo evento con calendario | `components/QueTeTrae.jsx`, `components/PlaneaVisita.jsx`, `components/Evento.jsx`, `components/TablaPlanes.jsx`, `pages/PrimeraVisita.jsx`, `data/eventos.js`, `data/planes.js` | `v41017-brio.test.jsx`; `verify-gimnasio-v41017.mjs` | Aprobado |
| RNF-B09 | V4.10.17: el disco se gira a mano con inercia (sin inercia con movimiento reducido) y deja desplazar en el teléfono; el título llega a la par sin cambiar de alto | `components/Disco.jsx`, `lib/giro.js`, `gimnasio.css` (`b-comprime`, `b-abre`) | `v41017-brio.test.jsx`; `verify-gimnasio-v41017.mjs` | Aprobado |

## Discrepancias y pendientes

- **RF-002:** falta la prueba del contacto real en Cotejo y Revista; va en sus entregas (la de Taller llegó en V4.10.18).
- **RF-003:** Cotejo recibe el enlace al cotizador en su entrega de V4.10 (Taller lo recibió en V4.10.18). Revista no está en la lista de V4.10, así que queda a decisión de Ian.
- **Revisión manual de accesibilidad:** TalkBack y teclado completo, sin prueba automatizable (`SEGURIDAD.md`).
- **Celosía:** el arrastre con el dedo solo se probó con el ratón; falta un teléfono real.
