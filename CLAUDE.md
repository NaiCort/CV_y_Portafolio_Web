# CV_y_Portafolio_Web: reglas para Claude

CV web y portafolio de Ian Habid Aldana Martínez, con ocho demos interactivas (siete por giro de
negocio y el showroom inmobiliario Celosía, V4.12.0) y un cotizador. Repositorio renombrado de `Multiples_Demos` a
`CV_y_Portafolio_Web` el 24/11/2026; sitio en https://cv-y-portafolio-web.vercel.app (el dominio
anterior, multiples-demos.vercel.app, redirige).
La fuente de planificación es el **Documento Maestro** (fuera del repositorio, versión
vigente: V4.9.5, revisión documental 9 del 25/11/2026; la PARTE XVIII tiene el estado actual). Este archivo resume lo que hace falta para trabajar
en el código sin tenerlo a la mano. Si algo aquí contradice una petición de Ian en la
conversación, manda lo que Ian diga y luego se actualiza este archivo.

## Leer primero: seguimiento

**Antes de cualquier pedido, leer `docs/SEGUIMIENTO.md`.** Resume lo hecho, lo decidido, lo que
falta en orden, las reglas que más se olvidan y las lecciones aprendidas, para no depender de
conversaciones anteriores. Se actualiza al cerrar cada entrega. **Para seguir con la vuelta de mejoras, leer
después `docs/CONTINUAR.md`** (V4.12.14): plan de cada demo que falta, piezas reutilizables y lo demás pendiente,
en orden (DEC-046). La investigación de mejoras está en `docs/investigacion-2026-12/`.

## Metodología: Digital Development Handbook

Desde V4.10.3, el proyecto adopta el **Digital Development Handbook**, y el portafolio completo es su
**demo piloto** (`examples/cv-y-portafolio-web/` en ese repositorio). Desde V4.10.7 el handbook es
uno solo: `NaiCort/Digital-Development-Handbook`, versión 1.3.0 (DEC-033). La edición Claude
(`Digital-Development-Handbook-Claude`, 1.1.0) se integró en él y deja de usarse. Lo que el piloto
enseñe se anota en su `LESSONS.md` de ese repositorio. Leer `docs/HANDBOOK.md` (versión adoptada,
perfiles, equivalencias de plantillas y estado de cada regla GEN) y `docs/README.md` (índice de `docs/`).
- **Modo de cada pedido:** investigar, proponer, implementar o revisar. En los modos investigar
  y revisar no se cambia nada.
- **Decisiones** en `docs/DECISIONES.md` (DEC-…), con fecha, estado y fuente.
- **Requisitos y pruebas** en `docs/TRAZABILIDAD.md`.
- **Documentos de operación:** `docs/SEGURIDAD.md`, `docs/RENDIMIENTO.md`,
  `docs/DESPLIEGUE.md` y `docs/LICENCIAS.md`.
- **Cada `VALIDACION_V*.md`** termina con la tabla de puertas G0 a G7 (aprobado, fallido,
  bloqueado, no ejecutado o no aplica, con evidencia).
- **Si el handbook contradice este archivo**, manda este archivo; y sobre ambos, lo que Ian
  diga en la conversación.

## Principio rector

"Funcionalidad simulada no significa funcionalidad falsa." Todo control visible responde;
toda simulación declara que lo es; todo flujo pasa por cinco estados (inicial, selección,
procesamiento, resultado, salida); siempre hay un contacto real con Ian separado de las
acciones ficticias del negocio.

## Estado y orden de trabajo

- Se trabaja **una demo a la vez**, en este orden: Psicólogo (cerrada) → Restaurante
  (cerrada en V4.2.5 con **Patio 12**) → Café (cerrada en V4.3.6 con **Ladera**) →
  Gimnasio (cerrada en V4.4.8 con **Brío**) → Taller mecánico (cerrada en V4.5.6 con
  **Rosales y Vértice**) → Despacho contable (cerrada en V4.6.8 con **Cotejo**) →
  **Revista digital (cerrada en V4.7.21 con Rubor, Prisma y Umbral)**. Las siete demos están
  terminadas; sigue la **fase de ajustes V4.8 a V4.11**, cuyo plan original está archivado en `docs/historial/PLAN_V4.8.md` (el orden vigente, que se lee antes de trabajar, está en `docs/CONTINUAR.md`): V4.8.0 preparación (hecha) → V4.8.1–V4.8.7 CV web y portafolio (cerrado en V4.8.7; la portada
  se prerenderiza al compilar con `scripts/prerender.mjs`; las demás rutas usan `dist/app.html`; desde V4.10.6 el código del CV se carga aparte y solo la portada lo precarga)
  en `/` → **V4.9** cotizador base (cerrado en V4.9.5) → **V4.10** demos en orden (Psicólogo, que se reconstruye desde cero como landing de una página, Patio 12, Ladera,
  Brío, Taller y Cotejo), con subversiones consecutivas V4.10.1, V4.10.2…, cada una conectada al cotizador →
  **V4.11** ajuste final del cotizador (cada etapa con su versión menor, decisión de Ian del 25/11/2026). Catálogo de demos en `src/data/demos.js` y datos del CV en
  `src/data/cv.js`. El CV vive en `src/pages/Bienvenida.jsx` y `src/pages/cv.css`, con
  su ficha en `docs/FICHA_CV.md` (dirección «Brasa»; leerla antes de tocarlo) y pruebas de navegador en
  `npm run test:browser:cv`; el cotizador (V4.9.0) está en `src/pages/Cotizador.jsx`, con su catálogo en `src/data/catalogo.js`, el cálculo en `src/lib/cotizacion.js` y el envío en `src/lib/solicitud.js` (ficha en `docs/FICHA_COTIZADOR.md`).
- **Restaurante = solo Patio 12.** No se construyen las sub-categorías (fonda, comida
  rápida, lujo) ni el panel de empleados y precios: ambas ideas quedaron descartadas.
- **Café = Ladera**, una sola identidad y un solo local, sin gestión de empleados. Su
  ficha está en `docs/FICHA_CAFE.md`; leerla antes de tocar `src/giros/cafe/`.
- Idea a futuro, sin fecha: una demo de empresa con gestión de empleados.
- **No se modifican demos ya cerradas** mientras se construyen las demás. Mejoras y
  correcciones a demos existentes se anotan en "Pendientes para las demos" (abajo)
  y se hacen en V4.10, dentro de la entrega de cada demo. Excepción: un error real en un componente
  compartido que rompa algo se corrige de inmediato.
- Fuera de alcance en todas las demos: backend, cuentas reales, pagos, inventario real.

## Versionado y commits

- Versión `V4.x.#` según la demo que originó el cambio, no según los archivos tocados.
- Mensajes de commit sin acentos ni guion largo, empezando por la versión
  (`V4.3: ...`). Commits pequeños; formato, herramientas y código del sitio van separados.
- Cada entrega actualiza `package.json` (versión), `CHANGELOG.md`, `docs/ESTADO_V*.md`,
  `docs/VALIDACION_V*.md` y `docs/SEGUIMIENTO.md`. Separar siempre: implementado, verificado en pruebas,
  desplegado en producción.
- Flujo: rama → pull request → vista previa de Vercel revisada por Ian en su teléfono →
  merge a `main` → producción.
- **Solo `main` vive en GitHub** (Ian, 8/12/2026). Cada entrega usa una rama temporal `claude/…` que se
  borra en cuanto su pull request se fusiona (GitHub: Settings → General → «Automatically delete head
  branches»). Si alguna queda, se borra solo si ya está fusionada en `main`
  (`git merge-base --is-ancestor`). Ese día se borraron 26 ramas ya fusionadas.

## Comprobaciones antes de subir

```bash
npm run lint
npm run format:check
npm test
npm run build
npm run audit:presupuesto
```

Las pruebas de navegador (`npm run test:browser:*`) se corren al cerrar una versión, con
`DEMO_START_PREVIEW=1` (levantan su propio `vite preview`). La vista previa aplica los mismos
encabezados que Vercel (`vercel.json`), incluida la política de contenido completa (aplicada desde
V4.10.4), y cualquier aviso de esa política hace fallar la suite. Para probar un cambio de la
política, se agrega primero «solo en reporte» y se prueba con `CSP_ESTRICTA=1`, que lo aplica de
verdad en la vista previa. Herramientas de la pasada final:
`npm run audit:encimados -- /ruta1,/ruta2` y `npm run audit:cwv -- /ruta` (contra
`vite preview` en 4173), una vez por tema o variante: `DEMO_STORAGE=clave=valor` la fija antes de
cargar (p. ej. `DEMO_STORAGE=demo-psicologo-theme=neblina`). Chromium y Playwright ya están instalados en el entorno de nube.

## Diseño: Guía de identidad y calidad visual v1.1

Cada demo nueva empieza por su **ficha de identidad** en `docs/` antes de escribir código:
paleta (dominante, acento, neutro con hex y regla del acento), dos tipografías, radios y
sombras, movimiento y su motivo, densidad, 2–3 anclas visuales, patrones prohibidos.
Prohibir no basta: la ficha da una dirección propia.

Regla de conteo: máximo uno o dos patrones vigilados por pantalla. Vigilados: Inter para
todo; morado/índigo; degradados y texto con degradado; brillos, auroras y manchas de luz;
vidrio en todo; etiqueta (eyebrow) sobre el título; serif cursiva como acento en un
título; tres tarjetas iguales con ícono arriba; tarjetas dentro de tarjetas; borde de
color en un lado; pasos 1-2-3 y numeración 01/02/03 decorativa; filas de cifras;
todo centrado; monoespaciada como adorno; verde esmeralda de respaldo; los mismos íconos
de Lucide en cada tarjeta; muro de logos; emojis como íconos; la misma aparición hacia
arriba en todo; Title Case; el glifo ✨.

Reglas de oficio: fuentes e imágenes servidas desde el propio sitio (no Unsplash ni
Google Fonts en tiempo de ejecución); cifras tabulares en precios; un solo h1 y
metadatos propios por ruta; sin `href="#"`; movimiento con ease-out, 200–300 ms, entradas
desde escala 0.95, y fundido cuando se pide movimiento reducido. Pasada final: contar
patrones, temáticar selección, foco, barras de desplazamiento y subrayado, correr
`/impeccable audit` y `web-design-guidelines`, medir Core Web Vitals y probar en móvil.

Herramientas instaladas en `.claude/` (ver `.claude/README.md`): frontend-design,
impeccable, web-design-guidelines y web-quality-skills.

## Estado de Psicólogo

**Psicólogo = Valeria Romero**, reconstruida desde cero en V4.10.2 como landing de una sola página
con tres temas intercambiables que comparten el contenido de `src/giros/psicologo/data/consultorio.js`:
«Sala con luz» (bandas y foto en arco), «Neblina» (portada de niebla, gafete y pausas fotográficas) y
«Cuaderno» (notas al margen, polaroid y lista de libreta). Agenda simulada (llamada previa o primera
sesión, zona horaria y recordatorio por WhatsApp de ejemplo), «Respira conmigo», ayuda en crisis con
teléfonos reales, cédula verificable, sin testimonios ni autoevaluaciones ni datos de salud en
formularios. Cada tema se cotiza con su identificador (`psicologo-sala`, `psicologo-neblina`,
`psicologo-cuaderno`). Desde V4.10.5: al cambiar de tema, un velo y vuelta arriba; «Respira conmigo»
con un disco que nace, crece, se encoge y se apaga; portada animada, plegables suaves y mapa sin
advertencias (`src/lib/estiloMapa.js`). Leer `docs/FICHA_PSICOLOGO.md` antes de tocar
`src/giros/psicologo/`. Pruebas de navegador en `npm run test:browser`. Ian revisó la vista previa e
integró V4.10.5 (pull request #91, 26/11/2026). En V4.10.11 (versión 4.12.9), primera de la vuelta
de mejoras: encabezado que acompaña al bajar (DEC-044, `src/hooks/useEncabezadoAlBajar.js`, que
reutilizan las demás demos), selector de tema dentro de él, «Agenda» en la primera pantalla del
teléfono, cómo se paga en Honorarios y movimiento ligado al desplazamiento en Neblina y Cuaderno.
En V4.10.12 (versión 4.12.10): «Respira conmigo» con dos ritmos con fuente (exhalación larga 4-6 y
cuadrada 4-4-4-4), cambio de tema en tres tiempos (DEC-045), grano y ondas en Sala, bruma en
Neblina y dibujos de línea (`components/Dibujo.jsx`) con marcatexto en la palabra clave en Cuaderno; luego, el arco
que se abre en Sala, ilustraciones en «Cómo trabajo» junto a las fotos (nunca en su lugar) y las fuentes de Cuaderno
recortadas con `fonttools`. Psicólogo queda terminado; el prerenderizado va al final, para todas las demos. Todo dato de salud, dinero o ley que
muestre una demo cita su fuente (`docs/INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md` es el modelo).

## Estado de Restaurante

**Restaurante = Patio 12**, cadena ficticia de «cocina de barrio» con 16 locales simulados en México y
Estados Unidos: carta con personalización, carrito, espera de mesa, pedido, seguimiento con contador
flotante, reservas, perfil de ejemplo, mapa y QR. Entregada en V4.10.6 con su ficha a posteriori
(`docs/FICHA_RESTAURANTE.md`, leerla antes de tocar `src/giros/restaurante/`): sin etiquetas en
mayúsculas ni numeración decorativa, aviso de privacidad de ejemplo, «Cotiza un sitio como este»
(`patio-12`), colores y tipografías como variables, fotos en el tamaño justo y movimiento «servir la
mesa». Su estado y su contador llegan con su ruta (`RestauranteRuta.jsx`), no con el paquete común.
Pruebas de navegador en `npm run test:browser:restaurante` (y `:v423`, `:v424`, `:v425`). Ian la
integró (pull request #93). En V4.10.13 (versión 4.12.11), segunda de la vuelta de mejoras: barra de
servicio en dos chips y comida en la primera pantalla del teléfono, categorías en chips fijos, filtro
«Evitar» con aviso de contacto cruzado (fuentes en `docs/INVESTIGACION_PATIO12.md`), «Pedir lo
mismo», ocasión y `.ics` en la reserva, el plato que vuela al pedido (`components/vuelo.js`) y la
comida corrida de Xalapa: «Menú del día» y «Modo dueño» simulado, en vivo entre pestañas con el
evento `storage` (`data/menuDelDia.js`, `hooks/useMenuDelDia.js`; `npm run test:browser:restaurante:menu`).
En V4.10.14 (versión 4.12.12): fotos que llenan su marco (`object-fit: cover` y `FOCOS`), color de
cada foto mientras carga (`COLORES`), grano de papel, fotos que se destapan al bajar, reacomodo FLIP
(`hooks/useReacomodo.js`) y la foto que viaja de la tarjeta al diálogo con View Transitions
(`components/fotoCompartida.js`; `npm run test:browser:restaurante:v41014`).

## Estado de Celosía

**Celosía**, showroom inmobiliario en `/inmobiliaria` (V4.12.0, excepción al orden por DEC-034;
Ladera y V4.11 siguen después). Torre ficticia en Xalapa con 24 vistas renderizadas en Blender
(`scripts/inmobiliaria/torre-blender.py`) y la silueta de cada piso, plano de cada piso, ficha de
cada departamento con recorrido 360° (Photo Sphere Viewer y three, cargados solo al abrir el
recorrido y medidos aparte en el presupuesto, DEC-035), plan de pagos, apartado simulado y visita.
Panoramas CC0 de Poly Haven presentados como «interior de referencia» (DEC-036). Ficha en
`docs/FICHA_INMOBILIARIA.md`; leerla antes de tocar `src/giros/inmobiliaria/`. Pruebas de navegador
en `npm run test:browser:inmobiliaria`. Sin consejos de inversión: el plan de pagos es un ejemplo.
Su mejora visual (renders nuevos en Blender, entorno real, estudio de sol, puesta en escena y
herramientas de Blender 5.3) está investigada en `docs/MEJORA_CELOSIA.md`: leerla antes de retomarla,
en su turno de la vuelta de mejoras (DEC-043).

## Utilidades comunes (V4.12.1)

Entrega común antes de Ladera (DEC-038):
- **Tarjetas al compartir:** cada demo, cada cabecera de la Revista y el cotizador tienen título,
  descripción e imagen de 1200 × 630 en `src/data/compartir.js` y `public/compartir/`.
  `scripts/prerender.mjs` escribe `dist/compartir/<id>.html` y falla si `vercel.json` no tiene las
  mismas reglas, en el mismo orden. Al cambiar la portada de una demo, recapturar su imagen con
  `npm run compartir:imagenes` (sobre `vite preview`).
- **Selector de tema plegado en el teléfono** (640 px o menos) en Psicólogo, Brío y Taller:
  `src/components/PliegueTema.jsx` y `src/hooks/usePliegueTema.js`. Un selector nuevo de otra demo
  usa lo mismo. En las suites, `abrirTemas(page)` lo despliega antes de elegir.
- **Calendario:** `src/lib/ics.js` y `src/components/BotonCalendario.jsx`. Las demos siguientes
  usan esta utilidad, no una copia.

## Estado de Café

Café (Ladera) cerrado en V4.3.6 con la dirección «Tueste» (ficha v2 en
`docs/FICHA_CAFE.md`): V4.3.5 rediseño y V4.3.6 privacidad, alérgenos, IVA, tamaños y
cómo llegar. Pruebas de navegador en `npm run test:browser:cafe`. Idea guardada: los
bloques de color de la maqueta «Fachadas» para una demo futura.

**V4.10.9 (versión 4.12.2, DEC-039):** lista fija de V4.10 y mejoras de la
investigación del 7/12/2026: «Lo de hoy en la barra», comparar dos lotes, bolsa para recoger
(`state/bolsa.js`), pantalla encendida en Prepara (`src/hooks/usePantallaEncendida.js`, reutilizable),
cata en el calendario, sello del pedido y relieve ligado al desplazamiento sin framer-motion.
Respaldos medidos por peso y anchura en `cafe.css`; Inicio y Visítanos llevan la precarga de su
foto en el HTML (`dist/compartir/cafe-inicio.html` y `cafe-visitanos.html`). Rama
`claude/ladera-v4.10.9`, apilada sobre la de V4.12.1.

**V4.10.15 (versión 4.12.13):** encabezado que acompaña e índice de la carta con *scroll spy*,
vuelo al pedido, transiciones de elemento compartido (`components/fichaCompartida.js`), corte del
método sincronizado con el temporizador y tono opcional, relieve real (`scripts/relieves-ladera.py`,
un JSON por relieve cargado aparte en `data/relieves/`; atribución INEGI, SRTM y GMTED2010), fotos
de Xalapa, bolsa en Blender (`scripts/bolsa-ladera*.py`) y fuentes recortadas con fontTools
(`npm run test:browser:cafe:v41015`). Las fincas siguen siendo ficticias; pueblos y terreno, reales.

## Medición con visitantes reales (V4.12.3)

Vercel Speed Insights (DEC-040) solo entra en las compilaciones de Vercel: `vite.config.js` define
`__SPEED_INSIGHTS__` con `VERCEL === "1"` y `src/main.jsx` lo carga después de la página, con la
ruta sin parámetros. En local, en las pruebas y en la vista previa no existe, así que no altera el
presupuesto ni las suites. Si se cambia qué se envía, `/privacidad` se actualiza en la misma entrega.
No se agrega `<SpeedInsights />` en `App.jsx`, aunque lo proponga Vercel (pasó en el pull request #99):
`tests/v4124-speed-insights.test.js` lo impide. Desde V4.12.5 no se carga en navegadores automatizados
(`navigator.webdriver`, Lighthouse): las suites, Unlighthouse y `audit:cwv` no cuentan como visitas.
Desde V4.12.6 la carga vive en `src/lib/medicionReal.js`, que da a cada página su ruta con nombre.
Una ruta nueva con parámetro (`path="x/:id"`) necesita su plantilla en `PLANTILLAS`; la prueba
`v4126-rutas-medicion` lo exige.

## Estado de Gimnasio

**Gimnasio = Brío**, cerrado en V4.4.7 y ampliado en V4.4.8 con las propuestas de
`Digital-Development-Handbook/research/sitios-por-giro/gimnasio.md`: club ficticio de cinco sucursales en Xalapa con clases
y reservas, planes y alta, área de socio con un perfil de ejemplo, coaches con evaluación
gratuita, tienda corta y «Tu primera visita». Dirección «Combinada» con dos temas (Cobalto y
Distrito); las tarjetas de clase son el enlace y su video en color solo corre al
activarlas. Cerrado con el visto bueno de Ian el 16/11/2026. Pruebas de navegador en
`npm run test:browser:gimnasio`. Leer `docs/FICHA_GIMNASIO.md` antes de tocar
`src/giros/gimnasio/`. Sin medio propio todavía: Movilidad y Ritmo. Pasó por la lista fija en
V4.10.10 (versión 4.12.7): selector de tema en el encabezado (DEC-042), mapa sobre el motor
compartido, disco con CSS, política de reserva en una línea, clase reservada en el pase, pantalla
encendida, visitas del mes en discos y colores con nombre en `gimnasio.css` (ninguna regla lleva un
color fijo; `tests/v41010-brio.test.jsx` lo exige).

## Estado de Taller mecánico

**Taller = Mecánica Rosales y Vértice**, cerrado en V4.5.6 con el visto bueno de Ian
(17/11/2026): dos talleres ficticios en Xalapa, uno por tema, sobre la misma estructura
(dirección «Combinada»: testigos del tablero y orden de servicio en papel). Rosales es familiar,
de un solo local, sin cuenta y con revisión de usados; Vértice es multimarca con cuatro
sucursales, hojalatería con calculadora de deducible, híbridos y «Mi garaje» con un perfil de
ejemplo. Ambos: mapa, cita, presupuesto con visto bueno por partida, lista de precios y aviso
de privacidad. Sin venta de refacciones. Leer `docs/FICHA_TALLER.md` antes de tocar
`src/giros/taller/`. Pruebas de navegador en `npm run test:browser:taller`.

## Estado de Despacho contable

**Despacho = Cotejo**, cerrado en V4.6.5, ampliado en V4.6.6 con la investigación extra
(`Digital-Development-Handbook/research/sitios-por-giro/despacho-contable.md`) y rediseñado en V4.6.7 y V4.6.8, con el visto bueno de Ian (18/11/2026): un solo despacho ficticio en Xalapa para
personas físicas y empresas, con una contadora al frente (inventada) y dos fotos ilustrativas de Unsplash
(retrato y sala; el pie dice que la persona no es Elena). Dirección
«Expediente»: semáforo de cumplimiento y recibo por régimen; desde V4.6.7, portada editorial (mezcla de
«Libro mayor» y «Consulta» elegida por Ian): libro mayor animado, panel con foto real de Xalapa y el
expediente sobre una foto de consulta; desde V4.6.8, el mismo sistema «libro mayor» en todas las páginas. Precios aproximados y
cotización; todos los servicios y herramientas (diagnóstico, calendario, calculadoras). El
portal de cliente es un «expediente» ligero sin contraseña (ver la sección 9 de
`docs/INVESTIGACION_DESPACHO.md`). Páginas: inicio, precios y cotización, diagnóstico,
calendario, calculadoras, Tu expediente (con recordatorio por WhatsApp), servicios, regularización, guías
cortas y aviso de privacidad; en la portada, especialidades y opiniones de ejemplo; en Precios, «Antes de
contratarnos». Leer `docs/FICHA_DESPACHO.md` antes de tocar
`src/giros/despacho/`. Pruebas de navegador en `npm run test:browser:despacho`.

## Estado de Revista digital

**Revista = Rubor, Prisma y Umbral**, cerrada en V4.7.21 con el visto bueno de Ian (21/11/2026) y en producción: una demo con tres sitios en `/revista`.
- **Rubor**, moda y celebridades: un solo editor; la portada es siempre el número más reciente y se
  hojea bajando; cabecera semitransparente fija con menú de números; cada número con su paleta.
  Cupón de suscripción y carnet de lectora, índice por sección y «Detrás de cámaras» como hoja de
  contactos (V4.7.15).
- **Prisma**, ciencia y tecnología en acceso abierto: varios autores con perfil, estante de números,
  lectura completa y PDF etiquetados de los N.º 24 y 23, manuscrito para publicar, recorrido de envíos,
  áreas como tabla periódica y sostenimiento (V4.7.15 y V4.7.17).
- **Umbral**, fotografía y diseño: rehecho desde cero en V4.7.14 como revista de carteles
  (ficha en `docs/FICHA_UMBRAL.md`): motor de carteles por capas con despiece 3D, dos dossiers
  completos («Entre líneas» y «Otra perspectiva»), «Agua» (N.º 06) completo y tres láminas de archivo;
  fotos de Pexels con recortes (rembg) en `public/revista/umbral/`.
- **Reglas de Ian para toda la revista:** cada sección representa una o dos páginas de revista; nada
  interrumpe esa lógica (sin avisos o créditos sueltos entre pliegos: van en el pie de foto o
  en el colofón). **Todas** las páginas con el mismo nivel de detalle que la portada (también
  se aplicará después a las demás demos). Música: una pista por revista, con una bocina
  transparente abajo a la derecha (silenciada al inicio) y volumen vertical al pasar el cursor;
  nada de barras extra arriba: solo el aviso de demo y la cabecera de cada revista. Pistas: Rubor
  «Night on the Docks», Prisma «Clean Soul», Umbral «Gymnopédie n.º 1» (Kevin MacLeod, CC BY 3.0).
- **Navegadores:** Ian no tiene dispositivos Apple ni usa Safari o Firefox por ahora (21/11/2026); la
  revisión es en su teléfono Android (Chrome o Edge). Safari, Firefox e iOS no son pendientes.
- **Oficio ya resuelto:** tipografías de respaldo con medida (ancho y altura) en `revista.css`;
  créditos dentro de cada sitio; detector de textos encimados y `impeccable` sin hallazgos propios.
Leer `docs/FICHA_REVISTA.md` antes de tocar `src/giros/revista/`. Pruebas de navegador en
`npm run test:browser:revista`.

## Pendientes para las demos (V4.10)

Se resuelven dentro de la entrega de cada demo (ver `docs/historial/PLAN_V4.8.md`).

1. ~~FloatingTimer solo dentro de `/restaurante/*`~~ (hecho en V4.8.0).
2. ~~**Bienvenida:** bajar patrones y pasar el catálogo a datos~~ (hecho en V4.8: la portada es el CV
   web, con un solo patrón vigilado, y el catálogo vive en `src/data/demos.js`). LinkedIn va al final.
3. ~~**Psicólogo:** fotos desde el sitio, Inter y consolidación de los temas~~ (hecho en V4.10.2: se
   reconstruyó desde cero con tres temas sobre un solo contenido).
4. ~~**Patio 12:** quitar la etiqueta en mayúsculas sobre el título en Inicio y Carta~~ (hecho en V4.10.6,
   en todas sus páginas).
5. ~~Ficha de identidad a posteriori de Patio 12~~ (hecha en V4.10.6: `docs/FICHA_RESTAURANTE.md`).
6. ~~Componentes compartidos (llamada comercial, banner, marca de agua)~~ (hecho en V4.8.0:
   `ComercialCTA` con h2 y sin etiqueta ni tarjeta; banner y autoría como `aside` con nombre;
   la marca de agua pasó a cerrar la página en vez de flotar).
7. **Precarga de fuentes en `index.html`** (todas las demos; Psicólogo y Patio 12 ya tienen respaldos medidos, desde V4.10.2 y V4.10.6): en red lenta, el cambio de
   tipografía mueve el texto (CLS 0.146 medido en Créditos de Ladera). Modelo ya probado en
   Cotejo (V4.6.8): tipografías de respaldo con `size-adjust` medido, que bajaron el CLS a 0.002.
8. Dependencias: en V4.10.3 se actualizaron vite, vitest, undici y zod, y Tailwind pasó a
   `devDependencies`; producción queda sin avisos. Resuelto en V4.12.3: `npm audit fix` actualizó
   `minimatch` y `cross-spawn` dentro de ESLint, y el audit completo queda en 0.
9. **Animaciones (DEC-027, pedido de Ian del 26/11/2026):** más y mejores en cada demo, con Psicólogo
   V4.10.5 como modelo; en **Taller**, además, transición con vuelta arriba al cambiar entre Rosales
   y Vértice (DEC-025). En Brío no hace falta: solo cambia la paleta.
10. **Mapa de Taller:** pasar su motor al mapa base compartido (`src/lib/mapaBase.js`, con el
   estilo corregido de DEC-028) para que la consola quede sin advertencias. Patio 12 y Psicólogo ya lo
   usan desde V4.10.6, y Brío desde V4.10.10.
11. **Taller:** su portada midió 2.77 s en el laboratorio de `docs/RENDIMIENTO.md` (meta: 2.5 s); se
   corrige en su entrega.
