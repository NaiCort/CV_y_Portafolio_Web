# Recursos de Patio 12

Las fotografías y fuentes de Patio 12 se sirven desde public/restaurante. El mapa de V4.2.2 consulta cartografía externa al abrirlo; los estilos generales del portafolio conservan sus proveedores previos. Fotografías ilustrativas; no se afirma que muestren un negocio real ni cada ingrediente de la carta.

| Archivo | Origen |
|---|---|
| pasta.webp | https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=82&fm=webp |
| hamburguesa.webp | https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=82&fm=webp |
| ensalada.webp | https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=82&fm=webp |
| patio-800.webp, patio-1200.webp y patio-1400.webp (desde V4.10.6; sustituyen a patio.webp) | https://images.unsplash.com/photo-1552566626-52f8b828add9, reducida con Pillow y guardada en WebP calidad 72 |

Descargados el 5 de octubre de 2026 bajo la licencia pública de Unsplash: https://unsplash.com/license. La licencia permite incorporar las fotografías al prototipo; no permite venderlas sin modificación significativa ni replicar un servicio competidor de imágenes.

Bitter y DM Sans provienen de Google Fonts. Se incluyen sus licencias SIL Open Font License en LICENSE-bitter.txt y LICENSE-dmsans.txt; fuentes originales en https://github.com/google/fonts/tree/main/ofl/bitter y https://github.com/google/fonts/tree/main/ofl/dmsans. Se conserva la respuesta CSS de origen en `docs/registros/fuentes-origen-patio12.css.txt`. Los alias CSS Patio Bitter y Patio Sans aíslan su uso en esta demo; no modifican el contenido de los archivos de fuente.

Para un cliente, sustituir imágenes y textos de muestra por materiales autorizados y representativos de su restaurante. La demo no presenta estas fotografías como trabajo para un cliente ni como imágenes de un restaurante real. Algunas referencias pueden contener marcas de productos; no implican una relación comercial.

## Fotografías añadidas en V4.2.1

En la entrega V4.2.1, cada producto recibió una fotografía local; ensalada, pasta y hamburguesa tenían dos vistas de referencia. La revisión vigente se describe al final de este documento. Los extras incluyen imágenes orientativas. Se conserva el encuadre completo con `object-fit: contain`, sin estirar las fotografías. Las recetas, ingredientes y cifras nutricionales son ejemplos ficticios independientes de las fotografías.

El registro [fotos-origen-patio12.json, sección v4.2.1](registros/fotos-origen-patio12.json) conserva la URL de descarga, la página y autor cuando fueron identificados, las dimensiones y la huella del archivo. Las imágenes nuevas se descargaron el 8 de octubre de 2026 bajo la [licencia de Unsplash](https://unsplash.com/license).

| Archivo | Autor o referencia |
|---|---|
| `sopa.webp` | sunorwind |
| `flan.webp` | J. Luis Esquivel |
| `queso.webp` | Ahmet Koç |
| `pollo.webp` | Angela Bailey |
| `pastel.webp` | Jennifer Pallian |
| `limonada.webp` | Rajasekhar R |
| `agua.webp` | Anshu A |
| `tacos.webp` | Jarritos Mexican Soda (sustituida en V4.10.13: Los Muertos Crew, Pexels) |
| `cafe.webp` | Gerson Cifuentes |
| `pasta-2.webp` | Referencia de Unsplash; URL en el registro |
| `hamburguesa-2.webp` | Referencia de Unsplash; URL en el registro |
| `ensalada-2.webp` | Referencia de Unsplash; URL en el registro |
| `aguacate.webp` | Referencia de Unsplash; URL en el registro |
| `hongos.webp` | engin akyurt |
| `tocino.webp` | Donald Giannatti |

Para producción se necesitan fotos de la misma receta y de sus variantes, además de información de ingredientes, alérgenos y nutrición validada por el establecimiento. Las fotografías de muestra no permiten inferir esos datos.

## Mapa y QR añadidos en V4.2.2

MapLibre GL JS 6.14.0 (BSD-3-Clause) y qrcode 1.5.4 (MIT), instalados mediante npm. Se conservan los textos íntegros de ambas licencias en `public/restaurante/licencias/`; se publican junto con el sitio. No se añadieron fotografías nuevas para esta entrega.

OpenFreeMap sirve la cartografía pública del mapa bajo demanda. Se conservan sus atribuciones a OpenMapTiles y OpenStreetMap, tanto dentro del mapa como en texto accesible. Las referencias de coordenadas y el carácter ficticio de rutas/cobertura se explican en [Mapa de Restaurante](MAPA_RESTAURANTE.md). No se redistribuye una base de datos de teselas con el proyecto.

## Revisión fotográfica de V4.2.4

El registro [fotos-origen-patio12.json, sección v4.2.4](registros/fotos-origen-patio12.json) contiene los seis archivos actuales que sustituyen fotos de versiones anteriores: URL, ficha pública, autor, licencia, fecha, dimensiones y SHA-256. Descargados el 15 de octubre de 2026 bajo la [licencia de Pexels](https://www.pexels.com/license/). Se verificaron fichas publicadas y aprobadas; no se incluyen archivos rechazados o sin ficha pública vigente. No se generaron fotografías con IA.

| Archivos actuales | Autor | Criterio |
|---|---|---|
| `ensalada.webp`, `ensalada-2.webp` | Kevser Köroğlu | Dos tomas de la misma ensalada y plato |
| `hamburguesa.webp`, `hamburguesa-2.webp` | Jhonny Salas Brochero | Plato y vista cercana de la misma hamburguesa |
| `queso.webp` | Anca | Queso horneado con verduras, sin confundirlo con otra entrada |
| `cafe.webp` | Pratikxox | Café negro servido desde una jarra |

La receta ficticia de ensalada añade zanahoria, betabel y rábano; el queso añade champiñones y espinaca. Se conservan sus precios, ingredientes previos e identificadores de configuración. La información nutricional se sigue calculando a partir de cantidades ficticias, no de las fotografías. Las fotos ilustran la preparación base y no se transforman al retirar o añadir ingredientes. Se retira la imagen del plato de queso como extra: no representaba una porción aislada de queso.

`pasta.webp` conserva su origen y licencia de Unsplash. Se retira `pasta-2.webp` porque mostraba otra receta; la galería no anuncia una segunda toma que no existe. Los demás archivos conservan su procedencia anterior. El registro V4.2.1 es histórico: sus huellas describen aquella entrega, no los seis archivos sustituidos ahora.

Pexels permite su uso en un sitio o aplicación; no se atribuye respaldo de los autores, de las personas o de las marcas visibles. Las fotografías forman parte del prototipo y no se ofrecen como una biblioteca de imágenes ni como material de un restaurante real. Para un cliente se usarán fotos autorizadas de sus propias recetas y porciones.


## Fotos sustituidas en V4.10.13

La revisión de V4.10.13 encontró cinco fotos que no coincidían con su plato. Con permiso de Ian se sustituyeron por `carta/chilaquiles.webp` (T.Tseng, CC BY 2.0), `carta/quesadillas.webp` (Popo le Chien, CC BY-SA 3.0), `carta/margarita.webp` (Akke Monasso, CC BY-SA 3.0) y `carta/cerveza.webp` (AxtImHause, CC BY 4.0), de Wikimedia Commons, y `tacos.webp` (Los Muertos Crew, [licencia de Pexels](https://www.pexels.com/license/)). La cerveza se recortó arriba para quitar a una persona desenfocada; las demás solo se convirtieron y redujeron. El registro [fotos-origen-patio12.json, sección v4.10.13](registros/fotos-origen-patio12.json) guarda ficha, autor, licencia, cambios, dimensiones, SHA-256 y la foto que sustituye; para estos archivos, los registros v4.2.1 y v4.2.5 son históricos. Las obras CC BY-SA derivadas (conversión a WebP) se ofrecen bajo la misma licencia.

## Carta ampliada de V4.2.5

Se incorporan 31 fotografías procedentes de Wikimedia Commons, verificadas individualmente. El registro [fotos-origen-patio12.json, sección v4.2.5](registros/fotos-origen-patio12.json) contiene autor, título de origen, ficha, licencia y enlace de licencia, dimensiones, fecha y SHA-256. No se asume que todas las fotos de Commons tengan una misma licencia: cada archivo conserva la licencia indicada en su ficha. Solo se utilizan licencias que permiten este uso, sin restricciones NC o ND.

Los créditos se publican en `/restaurante/creditos-fotos.html`, enlazado desde el pie de página del restaurante. Identifican también los cambios técnicos: reducción proporcional de tamaño y conversión a WebP. No se recorta ni se retoca el contenido. Se conserva la licencia correspondiente de las fotografías CC BY-SA; no se afirma propiedad exclusiva sobre ellas ni que su licencia se aplique al código de la colección.

Las fotografías ilustran platos base; no acreditan recetas, ingredientes, alérgenos, autenticidad regional ni porciones nutricionales. Algunas presentan marcas o establecimientos en su procedencia; no se atribuye una relación comercial con Patio 12. Para un cliente real, sustituir por material autorizado del negocio y validar los datos de su carta.

## Tamaños de V4.10.6

Para que el teléfono no baje fotos más grandes de lo que dibuja (DEC-021):
- **46 fotos de producto** tienen además una versión de 480 px (`-480.webp`), sacada de la foto ya servida: Pillow (LANCZOS), WebP calidad 72. Pesan 1.06 MB en lugar de 4.45 MB, y conservan el origen, el autor y la licencia de los registros v4.2.x.
- **La foto del local** sale de nuevo del original de Unsplash en 800, 1200 y 1400 px (67, 133 y 178 KB, frente a 432 KB de `patio.webp`).

Registro con la huella de cada archivo: [fotos-origen-patio12.json, sección v4.10.6](registros/fotos-origen-patio12.json). El sitio elige el tamaño con `srcset` y `sizes` (`src/giros/restaurante/data/fotos.js`).
