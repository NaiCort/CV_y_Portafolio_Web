# Ficha de identidad · Brío (Gimnasio, V4.4)

Guía de identidad y calidad visual v1.1 (Documento Maestro, Parte X). Versión 1: 14 de
noviembre de 2026. Dirección «Combinada» elegida por Ian a partir de tres maquetas
(Placa, Distrito y Pase), con dos agregados: video en lugar de fotos fijas y un segundo
tema de color.

Investigación previa: «Gimnasios: cómo funcionan sus sitios y apps» (Claude Docs), con
marcas reales (Smart Fit, Sports World, Planet Fitness, Orangetheory, Equinox, Anytime
Fitness, Barry's, PureGym, Wellhub, Gymbox) y las 13 referencias de Awwwards que eligió Ian.

## Concepto

**Brío, club de entrenamiento con cinco sucursales** en Xalapa (V4.4.1; antes, una ciudad
sin nombre con mapa dibujado). Cada sucursal está junto a un espacio público real que sirve de
referencia (Parque Juárez, Paseo de los Lagos, Macuiltépetl, Los Tecajetes, Parque Natura),
sin que haya un gimnasio en esos puntos. Una
membresía abre todas. Clases con coaches de planta, área de socio y tienda. Todo es
ficticio: sucursales, coaches, socios, precios y productos.

- **Idea propia del giro:** el **disco de pesas** como objeto de firma. Es el logotipo
  en grande, el marco de la portada y el color de acento (azul de 20 kg).
- **Tres caracteres, una marca:** la portada y los planes (claros, con el disco); las
  sucursales y las clases (franja oscura, mapa real de Xalapa en estilo oscuro y video en
  blanco y negro); el
  área de socio (aspecto de app, con teléfono).
- **Escena de uso:** desde el teléfono, antes de salir o en la fila del torniquete:
  qué tan lleno está, a qué hora es la clase, el pase para entrar.
- **Fuera de alcance:** gestión de empleados, cuentas y pagos reales, datos de salud de
  quien visita la demo, conexión real con relojes o apps de salud.

## Decisiones de Ian (14/11/2026)

- Gimnasio y club de varias sucursales, con clases y entrenadores.
- Tres membresías: básica (máquinas, regaderas y locker), intermedia (además clases y
  coach) y premium (todo, más productos incluidos y servicios que justifiquen el precio).
- Inicio de sesión simulado con un perfil ya creado; muestra lo que un visitante no ve.
- Datos de salud solo del perfil de ejemplo. La demo no pide datos de salud.
- Tienda completa con pocos productos.
- Fotos fijas sustituidas por video de personas entrenando, con los mismos filtros.
- Un segundo tema que use la paleta de Distrito sobre la misma estructura.

## Temas

Una sola estructura y dos paletas, cambiadas con variables de CSS (sin duplicar
componentes, a diferencia de Psicólogo). El selector es propio de Brío
(el selector compartido de la demo anterior se retiró en V4.12.19). Desde V4.10.10 va en el encabezado, plegado en un
botón con la paleta y el color del tema (DEC-042): flotando en la esquina tapaba el disco en el
teléfono y la barra de «Natura» en el escritorio. La elección se guarda en el navegador
(`brio-tema-v1`).

### Cobalto (predeterminado)

| Rol | Nombre | Hex | Dónde se usa | Contraste |
|---|---|---|---|---|
| Neutro | Gis | `#ECE8E1` | Fondo de portada, socio y planes | — |
| Superficie | Gis alto | `#F6F3EE` | Tabla de planes, fichas, pantalla del teléfono | — |
| Dominante | Hule | `#16171A` | Texto, bordes, franja oscura (`#141518`) | 14.7:1 sobre Gis |
| Texto secundario | Grafito | `#5D5E63` | Metadatos | 5.3:1 sobre Gis |
| Línea | Junta | `#D3CEC4` | Separadores de 1 px | — |
| Acento | Cobalto | `#1F47C9` | Disco, acción principal, plan destacado, etiqueta de hora | 6.1:1 sobre Gis; blanco sobre Cobalto 7.5:1 |
| Acento en oscuro | Cobalto claro | `#6A8CFF` | Sucursal elegida y pin del mapa en la franja oscura | 5.9:1 sobre `#141518` |
| Tinte | Cobalto pálido | `#E4E9FA` | Columna del plan destacado, aviso de tienda | Cobalto sobre tinte 6.2:1 |

### Distrito

| Rol | Nombre | Hex | Dónde se usa | Contraste |
|---|---|---|---|---|
| Neutro | Carbón | `#141312` | Fondo general | — |
| Superficie | Carbón alto | `#1C1A18` | Franja de sucursales y clases | — |
| Dominante | Hueso | `#EDE8DF` | Texto sobre carbón; fondo de planes y de la pantalla del teléfono | 15.2:1 |
| Texto secundario | Piedra | `#A39C90` | Metadatos sobre carbón (`#6B655C` sobre hueso) | 6.8:1 y 4.7:1 |
| Línea | Junta oscura | `#34302B` | Separadores | — |
| Acento | Terracota | `#B8431F` | Botones, disco, plan destacado | Blanco sobre terracota 5.4:1; terracota sobre hueso 4.5:1 |
| Acento en oscuro | Terracota claro | `#E0683F` | Títulos destacados y pin sobre carbón | 5.5:1 |

Regla del acento, en ambos temas: un solo color de acento por pantalla; marca lo que se
pide, se reserva o está elegido. Nunca degradados con él.

## Tipografía

- **Títulos y cifras grandes:** Anybody (variable, eje de ancho 50–150 %). El ancho
  cambia de carácter: extendida en la portada y los planes (112–150 %), angosta en
  sucursales y clases (55–80 %), normal en el área de socio (90 %).
- **Texto, navegación y botones:** Public Sans (variable).
- Cifras tabulares en precios, horas, aforo y minutos. Ambas OFL, servidas desde el sitio
  con precarga, para evitar el salto de tipografía medido en Ladera.
- Las mismas dos familias en los dos temas.
- Desde V4.10.16 Anybody va recortada a los caracteres del español, con todo el eje de
  anchura (50–150 %) y el peso de 400 a 900: `anybody-es.woff2`, 34.0 KB.

## Video y fotografía

- **Video corto en bucle** en lugar de fotos fijas: clases (combate, fuerza, ciclo,
  movilidad) y encabezados de Sucursales y Clases. **No GIF:** un GIF de 6 s pesa varias
  veces lo que un MP4 y no se puede pausar.
- Fuente: Wikimedia Commons, solo dominio público, CC0, CC BY y CC BY-SA, con autor,
  licencia y huella en `public/gimnasio/medios-origen.json` y créditos en su página.
  Candidatos encontrados: entrenamiento de box (Rumble in the Deid, dominio público),
  peso muerto y powerlifting (dominio público), kettlebell (CC BY-SA), ciclo en grupo
  (CC BY), salto de cuerda (CC BY-SA).
- **Formato:** montaje en color de 9–12 s con dos a cuatro tomas seguidas de la misma
  fuente, sin audio, 560–640 px de ancho, H.264 en MP4. Meta: menos de 800 KB por clip.
  Póster WebP: el primer cuadro del montaje.
- **Imagen divisoria (V4.10.16):** una foto fija a todo lo ancho, en blanco y negro desde el
  archivo, entre el pase y los planes (estante de mancuernas, dominio público). Pasa de escala
  1.2 a 1 al entrar en pantalla.
- **Tarjeta = botón (V4.4.5, decisión de Ian):** cada tarjeta de clase es el enlace para
  reservar, sin botón aparte. En reposo es una imagen fija en blanco y negro
  (`grayscale(1) contrast(1.1)`). Al pasar el ratón o enfocarla con el teclado recupera el
  color, corre el video y aparece «Reservar →»; al hacer clic abre la reserva. Con el dedo, el
  primer toque la activa y el segundo abre la reserva.
- **Reglas:** `muted`, `playsinline`, `loop`. El video se pide solo la primera vez que se
  activa la tarjeta y se pausa al soltarla; como nunca arranca solo, no hace falta un botón
  para pausar. Con movimiento reducido o ahorro de datos solo cambia el color. Nada de video
  en la portada (ahí está el disco), para no castigar la carga inicial.
- Los videos ilustran el ambiente; no se presentan como Brío ni como sus coaches.
- **Coaches sin foto:** las fichas son tipográficas (nombre en Anybody angosta y grande).
  Nadie de los videos se presenta como coach.
- **Tienda:** sin fotos de producto; cada producto tiene un dibujo de línea propio
  (trazo de 5 px redondeado, en el acento sobre el tinte), no íconos genéricos repetidos.

## Forma, sombras y densidad

- Botones en píldora; tarjetas de 18 px; tabla de planes de 24 px; teléfono de 52 px.
- Una sombra suave para lo que flota (ficha del mapa, tarjetas junto al teléfono,
  aviso). Profundidad por superficies.
- Portada con aire; horario, planes y tienda densos.

## Movimiento

- **Momento propio:** el disco gira al desplazarse (rotación ligada al scroll, SVG,
  sin WebGL). Desde V4.10.10 es CSS (`animation-timeline: view()`), sin framer-motion. Sin
  soporte o con movimiento reducido queda quieto a −18°. Su marco recorta con `overflow: clip`:
  con `hidden` el disco no gira.
- **El disco reaparece con sentido** (V4.10.10): la barra del alta se carga con el plan (uno, dos
  o tres discos por lado) y las visitas del mes del socio son una fila de discos pequeños.
- Pase QR que se renueva cada 30 s con una cuenta visible.
- Tarjetas de planes que se apilan al desplazarse en teléfono.
- Aforo que se actualiza con una transición corta (300 ms, con `transform` desde V4.10.10). Desde
  V4.10.16 la cifra rueda como odómetro (200 ms).
- Interfaz: 200–300 ms, ease-out, entradas desde 0.95, fundido con movimiento reducido. Desde
  V4.10.16 el arquetipo es enérgico: de 100 a 250 ms con `ease-out-expo`
  (`--b-ease-expo`), y el encabezado se esconde con `ease-in` (180 ms).
- **V4.10.16:** «Entrena» se comprime de 112 a 62 % de ancho en los primeros 180 px de
  desplazamiento (tipografía cinética, solo CSS); el pase crece de tarjeta a sección con
  `clip-path`; la clase viaja hasta la ventana de reserva (View Transitions, 250 ms); el mapa
  vuela a la sucursal en 800 ms. Con movimiento reducido, nada de eso.
- **V4.10.17:** las dos líneas del título se encuentran a 60 % de ancho («Entrena» se comprime y
  «en las cinco.» se abre). El disco se gira a mano con inercia (fricción de 650 ms) y se encoge
  a 0.97 al agarrarlo; con movimiento reducido gira sin inercia ni rebote. El nombre de la
  sucursal viaja de la lista a su página.

## Anclas

- Phive: objeto propio del gimnasio como firma y «elige tu club» como momento central.
- Temple Noble Art: sucursales sobre el mapa de la ciudad (en Brío, mapa real de Xalapa con
  MapLibre y OpenFreeMap, como el de Patio 12).
- Fenriz y Locomotion: fotografía en blanco y negro con un solo acento; clases con
  nombre propio.
- Fitonist: la app como protagonista, con el teléfono fijo.
- Gymbox: categorías de clase con nombre y lo que incluye la membresía dicho sin rodeos.

## Patrones vigilados permitidos con motivo

Fondo oscuro en la franja de sucursales y clases (y en todo el tema Distrito), letra
extendida y angosta como carácter, tarjetas sobre foto con velo oscuro para leer el
texto (función, no adorno).

## Patrones prohibidos

Cuenta regresiva de ofertas (y menos una que se reinicia sola, como la de Gymbox),
urgencia falsa, rojo y negro de plantilla, neón, brillos y manchas de luz, degradados
decorativos, cuerpos de banco de imágenes como portada, etiqueta sobre el título,
numeración 01–05 decorativa, tres tarjetas iguales con ícono arriba, filas de
palomitas en los planes, carruseles automáticos, emojis, imágenes generadas con IA cuando hay una foto real que sirve (DEC-041).

## Páginas previstas

| Página | Ruta | Contenido |
|---|---|---|
| Inicio | `/gimnasio` | Disco, aforo ahora, mapa, clases de esta noche, socio, planes |
| Sucursales | `/gimnasio/sucursales` | Mapa, ficha de cada sucursal, aforo por hora |
| Sucursal | `/gimnasio/sucursales/:id` | Estado ahora, semana, espacios, clases y coaches de la sede, precios, planear la visita, cómo llegar y cercanas (V4.10.17) |
| Clases | `/gimnasio/clases` | Horario filtrable, reserva con lugar, lista de espera |
| Planes | `/gimnasio/planes` | Comparador, alta en pasos, cancelación en un paso |
| Coaches | `/gimnasio/coaches` | Fichas, evaluación gratuita, paquetes de sesiones |
| Tienda | `/gimnasio/tienda` | Catálogo corto, producto, carrito, recoger en sucursal |
| Primera visita | `/gimnasio/primera-visita` | Llegada, qué traer, primer entrenamiento, horas tranquilas (V4.4.8) |
| Socio | `/gimnasio/socio` | Inicio de sesión de ejemplo, pase, reservas, semana, InBody, cancelar |
| Créditos | `/gimnasio/creditos` | Videos y fotos con autor y licencia |

## Investigación del giro y fuentes (V4.12.20)

La investigación general de sitios de gimnasio pasó al Handbook: [qué funciona en sitios de gimnasio](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/gimnasio.md). El Handbook es un repositorio privado: sus enlaces solo abren para quien tiene acceso. Por eso aquí se conservan las fuentes de los datos de ley, salud, dinero o seguridad que muestra la demo (DEC-045).

**Qué tomó la demo** (V4.4.8, a pedido de Ian): clase de prueba como segundo botón de la portada; nivel e intensidad por disciplina; «Tu primera visita» con horas tranquilas; aforo por hora; en Planes, «sin cuota de mantenimiento anual» y las preguntas de Profeco; accesibilidad y estacionamiento por sucursal; opiniones de ejemplo declaradas como ficticias; reserva al calendario (.ics).

| Dato que muestra la demo | Fuente |
| --- | --- |
| Lo que Profeco pide revisar antes de inscribirse (costo total, cancelación, cierre, seguro, servicio médico) | [Profeco](https://www.gob.mx/profeco/prensa/pide-profeco-a-las-y-los-consumidores-revisar-contratos-de-adhesion-antes-de-firmarlos?idiom=es) |
