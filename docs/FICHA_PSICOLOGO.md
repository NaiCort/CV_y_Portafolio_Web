# Ficha de identidad · Psicólogo, tres temas (V4.10.2)

25 de noviembre de 2026. Ficha de la reconstrucción desde cero.
- **Fuentes:**
  - contenido y ley: `Handbook: research/sitios-por-giro/psicologo-contenido-ley-etica.md`;
  - diseño visual: `Handbook: research/sitios-por-giro/psicologo-diseno-visual.md`;
  - ampliación con Refero: `Handbook: research/sitios-por-giro/psicologo-diseno-ampliado.md`.
- **Maquetas aprobadas por Ian** el 25/11/2026, con los cambios de la ampliación.
- La ficha de la demo anterior queda en `FICHA_PSICOLOGO_ANTERIOR.md`.

## Lo común a los tres temas

- **Una landing de una sola página** para Valeria Romero, psicóloga ficticia en Xalapa.
  - El contenido vive en un solo archivo (`src/giros/psicologo/data/consultorio.js`).
  - Cada tema decide el orden, la composición y la piel; las palabras, precios y datos son los mismos.
- **Se cambia de tema** con el botón de la paleta, dentro del encabezado (V4.10.11; antes flotaba abajo a la derecha y tapaba el párrafo de entrada en el teléfono).
  - Se recuerda en el navegador.
  - Cada tema tiene su identificador para el cotizador: `psicologo-sala`, `psicologo-neblina` y `psicologo-cuaderno`.
- **Una sola acción principal:** «Agenda una llamada de 15 minutos». El color de acento solo va en ella.
  - Desde V4.10.11 está en la primera pantalla también en el teléfono: el botón del encabezado dice «Agenda» a 520 px o menos y su nombre accesible sigue siendo «Agenda una llamada».
- **Encabezado que acompaña** (V4.10.11, DEC-044):
  - se queda pegado bajo la barra de demo, con el fondo sólido de su tema;
  - en el teléfono se esconde al bajar y vuelve en cuanto la persona sube; con el menú abierto o el foco del teclado dentro, no se va;
  - una línea bajo el enlace marca la sección que se está leyendo (240 ms; quieta con movimiento reducido);
  - las anclas dejan el título debajo del encabezado;
  - en Neblina es transparente sobre la foto de la portada y se vuelve sólido al terminarla, ligado al desplazamiento.
- **Agenda simulada**, con los cinco estados:
  1. elegir llamada previa o primera sesión;
  2. modalidad, zona horaria si es en línea, horario y datos de contacto;
  3. procesamiento;
  4. resultado, con un recordatorio por WhatsApp simulado;
  5. salida.

  No pide motivo de consulta ni datos de salud.
- **Ayuda en crisis como pieza propia,** con un color distinto del acento:
  - va antes del contacto, en «Recursos» (junto a la nota de duelo) y en el pie;
  - tranquila, nunca un aviso rojo.
- **Lo legal, visible:**
  - cédula e institución en la portada y en el pie, con enlace al Registro Nacional de Profesionistas;
  - aviso de publicidad ante COFEPRIS;
  - aviso de privacidad para datos sensibles.

  El número de cédula y el de aviso son ficticios y lo dicen.
- **Sin testimonios:** en su lugar van formación, supervisión y un enlace a reseñas públicas simuladas (no se inventa ninguna reseña).
- **Sin autoevaluación clínica.** «Respira conmigo» sí va: un minuto de respiración que el visitante inicia y detiene.
- **Fotos y fuentes:**
  - fotos ilustrativas de Unsplash, servidas desde el sitio en WebP; el pie de la foto dice que la persona no es Valeria;
  - fuentes servidas desde `public/psicologo/fuentes/`, con fuentes de respaldo medidas (`size-adjust`).
  - al entrar directo con Cuaderno se precargan sus dos fuentes, Literata y Caveat (V4.10.11), para que el texto no salte al cambiar de letra;
  - desde V4.10.12, esas dos fuentes van recortadas con `fonttools` al latín del español: Literata de 400 a 700 de grosor y Caveat sin alternativas contextuales (`calt`). De 101 KB a 56 KB entre las dos.
- **Movimiento** (ampliado en V4.10.5, pedido de Ian):
  - entradas con fundido desde escala 0.95, de 240 ms con ease-out, una vez por sección;
  - **portada al cargar:** el título y el párrafo de entrada están quietos desde el primer cuadro; botones, nota y cédula entran escalonados (300 ms, 70 ms entre uno y otro) y la foto hace el gesto de su tema. Esta carga no funde el título, el párrafo ni las fotos: el navegador no da por pintado un elemento que se funde hasta que termina de aparecer, y eso retrasaría la carga del elemento principal (`RENDIMIENTO.md`);
  - **cambio de tema:** como cada tema tiene su estructura, un velo con el color y el nombre del tema nuevo cubre la página, la página vuelve arriba y el velo se retira. Así no se disparan solas las animaciones de más abajo. Pulsar el tema activo no hace nada. Desde V4.10.12 son tres tiempos (1.2 s, DEC-045): el velo se abre en círculo desde la paleta (450 ms) y el nombre entra con sus letras juntándose; sostiene 300 ms mientras se monta el tema nuevo; y se despide según el tema (450 ms): en Sala la luz se aclara, en Neblina la bruma se levanta de abajo hacia arriba y en Cuaderno la hoja rayada se va hacia arriba;
  - **preguntas y notas:** se abren con suavidad (250 ms) y su flecha gira (200 ms);
  - **agenda:** cada paso entra desde escala 0.95 (240 ms);
  - **botones:** ceden a escala 0.97 al presionarlos (150 ms);
  - **formulario:** al confirmar, la tarjeta entra y traza una palomita (V4.10.12);
  - **foco del teclado:** el anillo llega desde un poco más afuera y se ajusta en 120 ms (V4.10.12);
  - **«Respira conmigo»:** un anillo fijo y un disco que, antes de empezar, es invisible y diminuto. Al inhalar crece hasta llenar el anillo; al exhalar se encoge hasta casi desaparecer; al terminar o detener se encoge del todo y se apaga (0.9 s). Cada tema le da su color y su forma. Desde V4.10.12 hay dos ritmos (DEC-045, fuentes en `INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md`): «Exhalación larga», predeterminado (4 y 6 s, seis veces), y «Cuadrada» (inhala, sostén, exhala y pausa, 4 s cada uno, cuatro veces). Al sostener y en la pausa el disco se queda quieto y el anillo se marca. Debajo del botón va el aviso «Por la nariz si puedes y sin forzar: si te mareas o te falta el aire, cambia a la exhalación larga o vuelve a tu respiración normal.»;
  - **con movimiento reducido:** solo fundidos. No hay velo (el tema cambia y la página sube de inmediato), las fotos no se mueven y el disco de «Respira conmigo» no cambia de tamaño: se aclara y se oscurece al mismo ritmo;
  - nada se mueve solo: lo largo y lento solo existe en «Respira conmigo», a petición. Desde V4.10.11 el disco sigue una curva senoidal (`cubic-bezier(0.37, 0, 0.63, 1)`), más parecida a una respiración que la de antes.
- **Llamada comercial real** al final (`ComercialCTA`), con un segundo enlace: «Cotiza un sitio como este», que lleva al cotizador con el identificador del tema.
- **Prohibido en los tres:**
  - Inter;
  - Title Case;
  - emojis como íconos;
  - estrellas o reseñas inventadas;
  - datos de salud en formularios;
  - etiquetas en mayúsculas sobre los títulos;
  - sombras en tarjetas;
  - parallax y desplazamiento secuestrado;
  - promesas de resultado («cura», «garantizado»).
- **No va el botón «Salir de esta página»:** Valeria no atiende violencia ni trauma (sección 7 de la investigación de diseño). Si un cliente real atiende esos temas, se agrega.

## Sala con luz

- **Idea:** un consultorio con luz de tarde. Cálido y editorial, como una revista literaria impresa en papel crema.
- **Desde V4.10.12:**
  - grano de papel casi invisible (`feTurbulence`) y bandas de papel con borde en onda;
  - fotos un poco más cálidas;
  - retrato 4:3 en el teléfono;
  - la foto de «Tu primera sesión» se descubre de abajo hacia arriba;
  - el disco de Respira es una luz cálida con halo;
  - el arco del retrato se abre al bajar: el medio círculo se aplana hasta esquinas de 24 px y la foto crece un 4 % en los primeros 60vh (animación ligada al desplazamiento; quieto en Firefox y con movimiento reducido);
  - una ilustración por paso en «Cómo trabajo» (sillones, libreta y sendero), con mancha durazno detrás y trazo terracota, que se traza al entrar. Las fotos de personas se quedan: las ilustraciones se suman.
- **Paleta:**

  | Papel | Hex | Uso |
  | --- | --- | --- |
  | Lienzo | `#F7F4EE` | Fondo de la página |
  | Tarjeta | `#FFFFFF` | Superficies que se separan del lienzo |
  | Durazno | `#F8E4D6` | Una sola vez: el precio social |
  | Olivo profundo | `#2E3A2C` | Texto, y la banda de «Tu primera sesión» |
  | Olivo suave | `#55604F` | Texto secundario (6.0:1 sobre el lienzo) |
  | Arcilla (acento) | `#8F4A2B` | Solo el botón «Agenda una llamada» (6.6:1 con blanco) |
  | Pizarra (crisis) | `#33475B` | Bloque de ayuda en crisis |

  **Regla del acento:** la arcilla no se usa en enlaces, viñetas ni subrayados. Los enlaces van subrayados en el color del texto.
- **Tipografías:**
  - Fraunces 400 en títulos: −0.03 em e interlineado de 0.98 en el h1; nada de negrita;
  - Figtree en el texto, a 18 px con interlineado de 1.65.
- **Radios y sombras:**
  - píldora en botones;
  - 24 px en tarjetas;
  - la foto de la portada en arco (260 px arriba, 24 px abajo);
  - sin sombras; filete de 1 px `#2E3A2C1F`.
- **Movimiento:**
  - entradas con fundido desde escala 0.95;
  - al cargar, la foto en arco se asienta (de escala 1.06 a 1, en 300 ms);
  - en «Respira conmigo», un disco arcilla clara (`#EEC0A6`) dentro de un anillo arcilla.
- **Densidad:** media y aireada (96 px entre secciones en escritorio, 64 px en celular).
- **Estructura:** por bandas.
  - **Primero, la portada:** título, texto, acciones y cédula a la izquierda, y el arco a la derecha.
  - **Lista de dos columnas,** con filetes: «¿Te suena esto?», «Cómo trabajo» y «Sobre mí».
  - **Tarjetas blancas** en honorarios.
  - **Banda olivo a todo el ancho:** «Tu primera sesión» y «Terapia en línea».
  - **Después:**
    - «Respira conmigo»;
    - instituciones;
    - recursos;
    - preguntas;
    - crisis;
    - contacto;
    - pie.
- **Anclas:**
  - la foto en arco;
  - la banda olivo;
  - el círculo de respiración.
- **Patrones vigilados:** ninguno a propósito. Riesgo: «todo centrado». Todo va alineado a la izquierda.

## Neblina

- **Idea:** la niebla de Xalapa. Sereno, local y casi monocromo. La foto hace el trabajo emocional y la interfaz queda limpia entre las fotos.
- **Desde V4.10.12:** el borde de arriba de cada foto de pausa se funde con la página, y el disco de Respira es bruma (difuso al exhalar, nítido al inhalar). Los pasos de «Cómo trabajo» llevan la misma ilustración que en Sala, en línea fina azul petróleo y sin mancha, que se pierde hacia abajo en la bruma.
- **Paleta:**

  | Papel | Hex | Uso |
  | --- | --- | --- |
  | Lienzo | `#EEF2F3` | Fondo |
  | Blanco niebla | `#F9FBFB` | Gafete, tablas y formulario |
  | Tinta | `#1C2A36` | Texto, y la franja de crisis |
  | Tinta suave | `#4A5A66` | Texto secundario (6.3:1) |
  | Lago (acento) | `#2F5F6E` | Solo el botón «Agenda una llamada» (7.0:1 con blanco) |

  **Regla del acento:** junto al botón lago va un botón secundario con filete, nunca dos rellenos. La crisis usa la tinta de lado a lado.
- **Tipografías:**
  - Instrument Sans 500 en títulos, con −0.03 em en el h1;
  - Newsreader en el texto, a 19 px con interlineado de 1.7.
- **Radios y sombras:**
  - 8 px en fotos, gafete y tablas;
  - píldora en botones;
  - sin sombras;
  - líneas de contorno de 1 px como único adorno.
- **Movimiento:**
  - cada sección «se despeja» al entrar: fundido y desenfoque de 6 px a 0, en 280 ms;
  - al cargar, la foto de la portada se despeja: de desenfoque de 8 px y poco color a nítida, en 300 ms;
  - la foto de cada pausa se despeja mientras entra en pantalla (desenfoque de 6 px a 0), ligada al desplazamiento y sin JavaScript (V4.10.11);
  - en «Un minuto para ti», la lámpara de la foto no queda detrás del párrafo (V4.10.12): desde 900 px la foto se amplía 1.5 veces desde la izquierda y la lámpara asoma en el borde derecho; en lo angosto se muestra la parte izquierda, solo muro;
  - con movimiento reducido, solo fundido;
  - en «Respira conmigo», un disco de bruma azul lago (`#C5D9DE`) dentro de un anillo.
- **Densidad:** baja (amplios márgenes, honorarios en tabla, nada de tarjetas dentro de secciones).
- **Estructura:** por pausas fotográficas.
  - **Portada a todo el ancho** con la foto de niebla y un velo plano (sin degradado).
  - **Presentación** en tres columnas: retrato, texto y gafete con la cédula.
  - **«Lo que solemos trabajar»** sobre líneas de contorno, y después «Cómo trabajo».
  - **Pausa fotográfica 1** (bosque con niebla) con una frase.
  - **Honorarios en tabla,** y después la primera sesión y la terapia en línea en dos columnas.
  - **Pausa fotográfica 2** con «Respira conmigo».
  - **Después:**
    - instituciones;
    - recursos;
    - preguntas;
    - franja de crisis;
    - contacto;
    - pie.
- **Anclas:**
  - la portada de niebla;
  - el gafete;
  - las líneas de contorno.
- **Patrones vigilados:** ninguno. El velo de la portada es un color plano, no un degradado.

## Cuaderno

- **Idea:** la libreta de la terapeuta. Cercano y hecho a mano. Se lee como una publicación con notas al margen.
- **Paleta:**

  | Papel | Hex | Uso |
  | --- | --- | --- |
  | Papel | `#F6F5F4` | Fondo |
  | Papel hundido | `#EFEDEA` | Tarjetas, con filete interior de 1 px (sin sombra) |
  | Renglón | `#DEDAD2` | Renglones y filetes |
  | Grafito | `#2F2F33` | Texto (12.2:1) |
  | Grafito suave | `#55555B` | Texto secundario (6.8:1) |
  | Ocre (acento) | `#D9A441` | Solo el relleno del botón principal, con texto grafito (5.9:1) |
  | Ocre tinta | `#6E5212` | Anotaciones a mano (6.7:1) |
  | Tinta azul (crisis) | `#2B4A6F` | Recuadro de ayuda en crisis (8.3:1) |
- **Tipografías:**
  - Literata en títulos (600) y texto (400, de 18 a 19 px, con interlineado de 1.75);
  - Caveat solo en las anotaciones al margen y en la nota adhesiva.
- **Radios y sombras:**
  - esquinas irregulares de 4 a 12 px en botones (como recortadas);
  - polaroid con cinta en la portada;
  - sin sombras en tarjetas; la polaroid y la nota adhesiva llevan una sombra mínima porque son papel encima del papel.
- **Movimiento:**
  - casi nulo;
  - el subrayado de marcatexto se traza al entrar, en 300 ms; desde V4.10.11 también el título de cada sección lleva el suyo, en ocre claro (`#EFD089`), y desde V4.10.12 solo sobre la palabra clave (`<mark>`);
  - un dibujo de línea por sección bajo la nota al margen (V4.10.12, `components/Dibujo.jsx`), en la tinta del margen, que se traza al entrar; no se muestra en el teléfono. Las ilustraciones de «Cómo trabajo» de Sala y Neblina no se muestran aquí;
  - la nota adhesiva se asienta con un rebote leve al entrar y la foto de la mesa se descubre de izquierda a derecha (V4.10.12);
  - las notas al margen «se escriben» de izquierda a derecha al entrar su sección (300 ms);
  - al cargar, la polaroid se acomoda en su giro de 2° desde escala 0.95 (300 ms);
  - con movimiento reducido no se traza ni se escribe nada: solo fundidos;
  - en «Respira conmigo», un disco de marcatexto ocre (`#EFD089`) con borde irregular, dentro de un anillo punteado a lápiz.
- **Densidad:** alta y de lectura: retícula de impresión.
- **Estructura:**
  - **Retícula en escritorio:** columna de notas al margen (170 px), filete, columna principal y una tercera columna para la polaroid o la nota.
  - **En celular:** una columna, y las notas pasan debajo del párrafo que comentan.
  - **Orden:**
    - portada en renglones;
    - «¿Te suena esto?» con guiones a mano;
    - cómo trabajo;
    - sobre mí, con la formación como nota al margen;
    - honorarios como lista de libreta, con puntos guía hasta el precio;
    - primera sesión, con la nota adhesiva de confidencialidad;
    - terapia en línea;
    - «Respira conmigo»;
    - instituciones;
    - recursos como fichas;
    - preguntas;
    - crisis;
    - contacto;
    - pie.
- **Anclas:**
  - las notas al margen;
  - la polaroid con cinta;
  - el subrayado de marcatexto, como mucho uno por título.
- **Patrones vigilados:** uno a propósito, la letra a mano. No es de la lista, pero se raciona igual: solo en anotaciones.

## Contenido común (resumen)

| Pieza | Contenido |
| --- | --- |
| Persona | Valeria Romero: licenciada en Psicología por la Universidad Veracruzana y maestra en Psicoterapia Cognitivo-Conductual. Cédula 0000000, ficticia. Ocho años de práctica |
| Enfoque | Terapia cognitivo-conductual y de aceptación y compromiso, explicada sin jerga |
| Motivos | Ansiedad, duelo, autoestima y exigencia, pareja, estrés laboral, cambios de vida |
| Honorarios | Individual 650 MXN (50 min); adolescentes 650 MXN (50 min); pareja 1,100 MXN (75 min); en línea, igual que presencial; precio social 400 MXN con cupo limitado; llamada previa de 15 minutos sin costo; se paga sesión por sesión, sin paquetes ni pagos por adelantado, con recibo de cada sesión (V4.10.11) |
| Políticas | Cancelación con 24 horas; factura deducible pagando con tarjeta o transferencia; reembolso de seguro con factura e informe |
| Instituciones y colegas | Talleres para escuelas, charlas para empresas, supervisión e intervisión para colegas, y canalización |
| Recursos | Tres notas breves: cuando la ansiedad sube de golpe; el duelo no tiene calendario; cuándo buscar terapia |
| Preguntas | ¿Cuántas sesiones? ¿En línea funciona igual? ¿Atiendes adolescentes? ¿Das factura? ¿Lo cubre mi seguro? ¿Qué pasa si falto? ¿Lo que digo es confidencial? |
| Contacto | Formulario corto (nombre, cómo contactarte y tema general, sin texto libre), WhatsApp simulado, dirección de ejemplo con mapa y horario |

## Investigación del giro y fuentes (V4.12.20)

La investigación general de consultorios de psicología pasó al Handbook: [sitio real frente a la demo](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/psicologo-sitio-real.md), [contenido, ley y ética](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/psicologo-contenido-ley-etica.md), [diseño visual](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/psicologo-diseno-visual.md) y [diseño ampliado](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/psicologo-diseno-ampliado.md). El Handbook es un repositorio privado: sus enlaces solo abren para quien tiene acceso. Por eso aquí se conservan las fuentes de los datos de ley, salud, dinero o seguridad que muestra la demo (DEC-045).

**Qué tomó la demo:** cédula e institución visibles con número ficticio declarado; aviso de publicidad ficticio; ayuda en crisis en el pie y junto al contacto; sin testimonios, sin autoevaluaciones y sin datos de salud en el formulario; precios de Xalapa con precio social; llamada previa de 15 minutos sin costo; factura deducible pagando con tarjeta o transferencia.

| Dato que muestra la demo | Fuente |
| --- | --- |
| Cédula e institución en la publicidad (Ley General de Salud, art. 83; Reglamento de Publicidad, art. 19) y aviso de publicidad (art. 86) | [Meducatron](https://www.meducatron.com/blog/aviso-de-publicidad-cofepris) · [Medical Legal Center](https://medicallegalcenter.com/wp-content/uploads/2023/06/mlc-fundamentos-publicidad-medica-cofepris.pdf) |
| Sin testimonios de pacientes (Código Ético de la SMP, art. 145) | [Código Ético de la SMP (UNAM)](https://www.psicologia.unam.mx/documentos/pdf/comite_etica/CODIGO_ETICO_SMP.pdf) |
| Datos de salud como datos sensibles y aviso de privacidad (LFPDPPP 2025) | [Medware](https://medware.com.mx/articulos/posts/consentimiento-datos-sensibles-salud-lfpdppp-consultorio) · [Legiscope](https://www.legiscope.com/blog/aviso-privacidad-mexico-lfpdppp.html) |
| Consentimiento informado y expediente (NOM-004-SSA3-2012) | [SIDOF](https://sidof.segob.gob.mx/notas/docFuente/5272787) |
| Honorarios deducibles con CFDI, sin efectivo | [SAT](https://sat.gob.mx/minisitio/DeduccionesPersonales/gastos_medicos.html) |
| Seguros que no siempre cubren terapia | [Expansión](https://expansion.mx/finanzas-personales/2026/09/20/seguro-medico-puede-no-cubrir-esto-debes-revisar) |
| Líneas de crisis: 911, Línea de la Vida 800 911 2000, IMSS | [Find a Helpline](https://findahelpline.com/es-419/countries/mx) · [INMEGEN](https://www.inmegen.gob.mx/media/filer_public/26/05/21/sns_infografia5.pdf) · [IMSS](https://www.imss.gob.mx/node/112934) |
| Precios de sesión en Xalapa | [Doctoralia, Xalapa](https://www.doctoralia.com.mx/enfermedades/trastorno-de-ansiedad/xalapa) |
| Lenguaje seguro sobre suicidio | [Canadá](https://www.canada.ca/en/public-health/services/publications/healthy-living/language-matters-safe-communication-suicide-prevention.html) · [SAVE](https://www.save.org/wp-content/uploads/2026/05/Safe-Messaging-Guidelines-.pdf) |

Los tiempos de «Respira conmigo» citan sus fuentes en [INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md](INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md).
