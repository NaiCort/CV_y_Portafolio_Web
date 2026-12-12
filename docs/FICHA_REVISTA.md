# Ficha de identidad · Revista digital: Rubor, Prisma y Umbral (V4.7)

## Ampliación aprobada: Umbral (V4.7.3)

Ian aprobó el nombre Umbral y autorizó comenzar la implementación el 19/11/2026.
Es la tercera publicación de `/revista`: fotografía, diseño y cultura visual. Primera
entrega: portada, dos dossiers completos, perfil del creador de ejemplo y guardados.
No hay pagos ni cuentas reales. Rubor y Prisma siguen en construcción.

- **Dirección «Fragmentos»:** de las referencias de Ian se toman la tipografía monumental,
  el retrato, los recortes y el proceso creativo. Se mantiene lectura vertical en móvil.
- **Paleta:** papel frío `#F0F0EB`, tinta `#171B1A`, bosque `#163C35`, acento cobre
  oscuro `#894530`. El cobre se reserva a acciones y detalles, nunca al texto de lectura.
- **Tipografía:** Archivo variable local para titulares condensados y controles; Newsreader
  local para lectura y citas. Se reutilizan archivos OFL con sus licencias existentes.
- **Retícula:** portada asimétrica, fotografía en una ventana amplia y título que articula
  la composición; dossiers con texto de hasta 65ch y secuencias fotográficas. Sin tarjetas
  de servicios, cifras decorativas ni carrusel automático.
- **Movimiento:** cambios de estado y fundidos de 200 ms; sin scroll intervenido ni
  animación necesaria para leer. Foco visible y tamaños que respetan el zoom.
- **Fotografía:** recursos ya alojados y registrados en `medios-origen.json`, con créditos
  enlazados por pieza. Las personas y las historias son ilustrativas y ficticias.
- **Primera entrega común:** privacidad con borrado solo de Revista, búsqueda sin recorte
  de resultados, foco al navegar y marcadores por elemento para no sobrescribir otra pestaña.

La autorización del usuario amplía la ficha original de dos a tres sitios; las reglas
y decisiones originales que siguen describen las dos publicaciones existentes.

Guía de identidad y calidad visual v1.1 (Documento Maestro, Parte X). Versión 1: 18 de noviembre de 2026. Una sola demo, «Revista digital», con **dos sitios** sobre la misma base, como los dos talleres: **Rubor** (moda y celebridades) y **Prisma** (ciencia y tecnología). Nombres aprobados por Ian. Direcciones elegidas por Ian:

- **Rubor:** mezcla de las maquetas A «Noche» y C «Tipográfica», con A como base de la estética y la estructura.
- **Prisma:** mezcla de las tres maquetas (A «Nocturna», B «Papel», C «Grafito») con la paleta oscura y ámbar de A, más un azul eléctrico.

Investigación y respuestas de Ian: [Handbook: research/sitios-por-giro/revista-digital.md](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/revista-digital.md) (secciones 10 a 12). Referencias: [Handbook: research/sitios-por-giro/revista-referencias.md](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/revista-referencias.md).

## Lo que comparten

- **Contenido:**
  - más de veinte entradas en cada revista;
  - dos completas en cada una (Rubor: dos números para recorrer; Prisma: dos investigaciones para leer en el sitio y descargar en PDF).
- **Cuenta de ejemplo y marcadores en cada sitio:**
  - se guardan los números o investigaciones para verlos después;
  - todo vive en este navegador y se borra desde el aviso de privacidad.
- **Comentarios:** en las dos, con comentarios de ejemplo, respuesta propia simulada y «reportar».
- **Música de fondo** (único audio):
  - empieza apagada;
  - un botón visible en la cabecera la enciende, la pausa y regula el volumen (WCAG 1.4.2);
  - recuerda la preferencia;
  - pistas de licencia libre servidas desde el sitio.
- **Personas y marcas:**
  - celebridades, autores y editores inventados;
  - fotos de bancos libres, cada una con su aviso de persona ilustrativa;
  - cabeceras propias, sin marcas reales.
- **Ley:**
  - cintillo legal de ejemplo (reserva de derechos e ISSN ficticios, dichos como tales);
  - suscripción con cobro recurrente visible, aviso antes de renovar y cancelación en un paso (LFPC 76 Bis);
  - aviso de privacidad (LFPDPPP 2025).
- **Lo que no hay:** ventanas emergentes, anuncios que persiguen, sonido automático ni muros que tapen el texto.

## Rubor · moda y celebridades

**Concepto:**
- La portada del sitio es **siempre** el número más reciente, a pantalla completa, como la tapa de una revista impresa.
- Al bajar se **hojea** el número: sumario, carta de la editora, reportajes en dobles páginas y anuncios de página completa, como en papel.
- **Un solo editor:** la redacción de Rubor.

**Paleta** (noche de A; crema y rojo de C):

| Rol | Nombre | Hex | Dónde | Contraste |
|---|---|---|---|---|
| Dominante | Noche | `#121012` | Portada, dobles páginas oscuras, cabecera | Blanco 18.9:1 |
| Neutro | Crema | `#F1EAE1` | Páginas interiores claras (sumario, carta, texto) | Tinta 15.8:1 |
| Texto | Tinta | `#141012` | Texto sobre crema | — |
| Secundario | Humo | `#6B5F59` | Pies de foto y metadatos sobre crema | 5.2:1 |
| Acento | Rojo Rubor | `#C8102E` | Un solo elemento por pantalla: una palabra de la portada, la palabra gigante, la capitular, números del sumario | 4.9:1 sobre crema; sobre noche solo en tamaños grandes (3.2:1) |
| Acento claro | Rojo en noche | `#FF4D63` | Texto pequeño rojo sobre fondo oscuro | 5.9:1 |

**Regla del acento:** el rojo nunca es fondo de botones ni de bloques de interfaz; es tinta editorial. Los botones son blancos o negros con borde.

**Tipografías:**
- **Bodoni Moda** (OFL): la cabecera «RUBOR», títulos, cursivas de las segundas, cifras grandes («28») y capitulares.
- **Archivo** (OFL, ancho variable):
  - estrecho para titulares en mayúsculas, interfaz y textos de columna;
  - ultracondensado y negro para las palabras gigantes («ROJO»), en lugar de una tercera familia.
- Servidas desde el sitio, con tipografías de respaldo medidas (lección de Cotejo).

**Anclas visuales:**
1. **Cabecera enorme con la cabeza encima:** la figura recortada pasa por delante de las letras de «RUBOR» (foto de fondo, cabecera y recorte en tres capas alineadas).
2. **La palabra gigante** vertical u horizontal en rojo, detrás de la figura o abriendo un reportaje.
3. **Dobles páginas:** foto a sangre de un lado y texto a dos columnas con capitular del otro; mosaicos de fotos.
4. **Detalles de imprenta:** número, mes, precio, código de barras, folio en cada doble página.

**Cabecera del sitio:**
- Fija y semitransparente (desenfoque del fondo), con letras blancas.
- Contiene: «RUBOR», «Números ▾», «Secciones», «Detrás de cámaras», «Música», «Marcadores», la cuenta y «Suscribirme».
- El desplegable de números es translúcido y con desplazamiento: miniatura, número, mes y tema, del más reciente al más antiguo.
- Es el único elemento de vidrio del sitio.

**Movimiento:**
- Desplegable con fundido y escala desde 0.95 (220 ms).
- Al bajar, cada doble página entra con un fundido corto.
- La cabecera se oscurece un poco al dejar la portada.
- Con movimiento reducido, solo fundidos.

**Densidad:** baja. Mucha imagen y poco texto por pantalla, salvo en los reportajes.

**Prohibido en Rubor:**
- tarjetas en filas;
- etiquetas sobre los títulos de la interfaz;
- degradados;
- más de un rojo por pantalla;
- emojis;
- fotos de famosos reales;
- marcas de revistas reales.

## Prisma · ciencia y tecnología

**Concepto:**
- Catálogo de **números**: cada número es una investigación con portada.
- Al elegir uno, su portada crece y al lado aparecen el resumen, el estado, los autores (enlace a su perfil) y tres botones: **Guardar**, **Leer en el sitio** y **Descargar PDF**.
- **Varios autores** con perfil; los usuarios **publican sus propias investigaciones** (envío simulado con moderación).
- **Acceso abierto.**

**Paleta** (oscura y ámbar de A, azul eléctrico, y papel de B para leer):

| Rol | Nombre | Hex | Dónde | Contraste |
|---|---|---|---|---|
| Dominante | Pizarra | `#0F1114` | Fondo del catálogo | Texto 16.3:1 |
| Superficie | Panel | `#171A1F` | Cajas (tendencias, populares, últimas) | — |
| Línea | Borde | `#262A31` | Separadores | — |
| Texto | Niebla | `#ECEEF0` | Texto principal | — |
| Secundario | Ceniza | `#9AA1A9` | Metadatos | 6.7:1 sobre panel |
| Acento de acción | Ámbar | `#F2B33D` | Acción principal (Leer, Apoyar), número elegido, calificaciones | 10.2:1; texto oscuro encima 10.1:1 |
| Acento de enlace | Azul eléctrico | `#3D8BFF` (`#6EA8FF` en texto pequeño) | Autores, enlaces, etiquetas de área, versión | 5.3:1 y 7.2:1 sobre panel |
| Estado | Verde revisado | `#8FD19E` | «Revisado por pares» (siempre con texto) | 9.8:1 |
| Lectura | Papel | `#F4F1EA` con tinta `#1B1C1E` | Vista de lectura del artículo (modo papel por defecto; se puede leer en oscuro) | 15.1:1 |

**Regla de los acentos:** el ámbar es para la acción principal y lo elegido; el azul, para lo que lleva a otra parte (autores, áreas, enlaces). Nunca los dos en el mismo botón.

**Tipografías:**
- **Newsreader** (OFL): títulos y texto de lectura, en serif como en las maquetas B y C.
- **Space Grotesk** (OFL): interfaz, cifras, cabecera de las portadas y metadatos.

**Anclas visuales:**
1. **La portada del número:**
   - foto con banda sólida arriba (PRISMA · Vol. · N.º) y abajo (título y área en una etiqueta azul);
   - sin degradados ni franjas de color a un lado.
2. **El panel del número elegido:** portada grande a la izquierda y título grande en serif, estado, resumen, autores subrayados en azul y los tres botones.
3. **La hoja de lectura:** el artículo en papel claro, con resumen, figuras numeradas, notas y referencias, como en una revista científica (de B).

**Estructura del inicio** (de las capturas de Ian):
- **Cabecera:** búsqueda con Ctrl K, Marcadores, Apoyar, avisos y cuenta.
- **Estante de números** y panel del elegido.
- **En tendencia.**
- **Populares** (semana, mes, siempre).
- **Últimas publicaciones**, con versión y estado.
- **Selección del editor.**

**Movimiento:**
- El número elegido crece desde 0.95 y el panel cambia con un fundido (240 ms).
- Pestañas y avisos con fundido.
- Sin carruseles automáticos.

**Densidad:** media a alta en el catálogo; baja en la hoja de lectura.

**Prohibido en Prisma:**
- morado o índigo;
- degradados en las portadas;
- borde de color a un lado;
- tres tarjetas iguales con ícono arriba;
- monoespaciada como adorno (el DOI y el ORCID van en Space Grotesk);
- cifras inventadas sin decir que son de ejemplo.

## Páginas previstas

| Sitio | Página | Ruta |
|---|---|---|
| Ambos | Entrada de la demo (elegir revista) | `/revista` |
| Rubor | Número más reciente (portada y número completo) | `/revista/rubor` |
| Rubor | Número anterior | `/revista/rubor/numero/:n` |
| Rubor | Secciones | `/revista/rubor/secciones` |
| Rubor | Detrás de cámaras | `/revista/rubor/detras` |
| Rubor | Marcadores y cuenta de ejemplo | `/revista/rubor/cuenta` |
| Rubor | Suscripción (planes, renovación y cancelación) | `/revista/rubor/suscripcion` |
| Prisma | Inicio (estante, panel, tendencias, populares, últimas) | `/revista/prisma` |
| Prisma | Lectura de una investigación | `/revista/prisma/articulo/:id` |
| Prisma | Perfil de autor | `/revista/prisma/autor/:id` |
| Prisma | Explorar y buscar | `/revista/prisma/explorar` |
| Prisma | Publicar (envío simulado) | `/revista/prisma/publicar` |
| Prisma | Marcadores y cuenta de ejemplo | `/revista/prisma/cuenta` |
| Ambos | Créditos y aviso de privacidad | `/revista/:sitio/creditos` |

## Investigación del giro (V4.12.20)

La investigación general de revistas digitales pasó al Handbook: [qué es y cómo debe verse una revista digital](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/revista-digital.md) y [referencias de revistas](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/revista-referencias.md). Al construir la demo, los datos de ley que muestre (retratos y derecho de autor, renovación y cancelación, sonido automático) citan su fuente aquí o en `investigacion-2026-12/10_Revista.md` (DEC-045).

**Qué tomará la demo:** revistas ficticias con cabecera propia, publicadas por números; la portada del número como objeto de firma; plantilla de artículo con capitular, citas, pies y crédito; boletín y apoyo simulados, con cancelación en un paso; celebridades ficticias con aviso de persona ilustrativa; en Prisma, estado de cada texto, «cómo citar» y licencia.
