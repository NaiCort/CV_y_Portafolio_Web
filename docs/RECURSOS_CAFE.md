# Recursos de Ladera

Las fuentes y fotografías de Ladera se sirven desde `public/cafe`; la demo no carga recursos externos.

| Archivo | Origen | Licencia |
|---|---|---|
| `archivo-ladera.woff2` | Archivo (Omnibus-Type), del subconjunto latino variable de `@fontsource-variable/archivo` 5.3.0; V4.10.15: recortado a peso 400-800 y anchura 62-100 % (48 KB, antes 90) | SIL Open Font License 1.1, `LICENSE-archivo.txt` |
| `source-serif-4-ladera.woff2` | Source Serif 4 (Adobe), del subconjunto latino variable de `@fontsource-variable/source-serif-4` 5.3.1; V4.10.15: recortado a peso 400-700, tamaño óptico 8-60 (74 KB, antes 122) | SIL Open Font License 1.1, `LICENSE-source-serif-4.txt` |

V4.10.15: recorte con fontTools 4.69.1 (`fontTools.subset` y `fontTools.varLib.instancer`). Caracteres: U+0020-007E, U+00A0-00FF, rayas (U+2013, U+2014), comillas (U+2018, U+2019, U+201C, U+201D), viñeta (U+2022), puntos suspensivos (U+2026), euro (U+20AC) y menos (U+2212). Se quitan el hinting y las funciones tipográficas que Ladera no usa; se conservan kern, ligaduras y cifras (tnum, lnum, pnum, onum). Ninguna de las dos licencias declara un nombre reservado, así que el recorte conserva el nombre interno. Comandos:

```
python -m fontTools.subset <fuente>.woff2 --unicodes=<lista de arriba> --flavor=woff2 --layout-features=kern,liga,clig,calt,ccmp,locale,mark,mkmk,tnum,lnum,pnum,onum --no-hinting --desubroutinize
python -m fontTools.varLib.instancer <recortada> wght=400:800 wdth=62:100   # Archivo
python -m fontTools.varLib.instancer <recortada> wght=400:700 opsz=8:60     # Source Serif 4
```

Los alias CSS `Ladera Sans` y `Ladera Serif` aíslan su uso en esta demo.

## Bolsa en Blender (V4.10.15)

`public/cafe/bolsa/bolsa-<lote>-720.webp` y `-360.webp`: render propio de una bolsa de pie de papel kraft, una por lote, para «Tu bolsa para recoger». No es foto ni imagen generada con IA. Tres pasos, sin extensiones de Blender:

1. `python -I scripts/bolsa-ladera-etiquetas.py . <carpeta>`: la etiqueta de cada lote con Pillow (marca, nombre, relieve real del lote con su curva propia, pueblo, altitud, variedad, proceso y banda del color del lote), con las fuentes de Ladera instanciadas a TTF.
2. `blender -b --factory-startup --python scripts/bolsa-ladera.blend.py -- <etiquetas> <renders>` (Blender 5.3, Cycles en la GPU, 128 muestras, 720 × 900): superficie paramétrica con sello, válvula y arrugas; la etiqueta como textura; capturador de sombras sobre fondo transparente.
3. `python -I scripts/bolsa-ladera-webp.py <renders> public/cafe/bolsa`: deja solo la sombra de contacto y guarda WebP calidad 78 (unos 22 KB a 720 px y 12 KB a 360 px).

## Relieves (V4.10.15)

Las curvas de nivel son del terreno real alrededor de cada pueblo (Coatepec, Xico, Teocelo y Huatusco), de la ladera de Coatepec para la portada de Inicio y de la región del Cofre de Perote a Huatusco para el mapa de Origen. `scripts/relieves-ladera.py` las calcula una vez con numpy y Pillow desde los [mosaicos de elevación abiertos de AWS](https://registry.opendata.aws/terrain-tiles/) (formato Terrarium, sin cuenta; 70 mosaicos descargados el 8 de diciembre de 2026) y escribe un JSON por relieve en `src/giros/cafe/data/relieves/`, que la página carga aparte. Atribución requerida para México: «INEGI, Continental relief, 2016» y SRTM y GMTED2010 «courtesy of the U.S. Geological Survey»; está en `/cafe/creditos` y en la nota del mapa. Coordenadas de los pueblos: Wikipedia en español. Las fincas son ficticias: el cuadro marca un punto de la ladera con la altitud del lote, a menos de 4.5 km del centro del pueblo.

## Fotografías (V4.3.5, V4.10.15)

Once fotografías de [Wikimedia Commons](https://commons.wikimedia.org/), descargadas el 13 de noviembre de 2026, reducidas a 1280 px y 640 px y convertidas a WebP sin recortes ni retoques. `docs/registros/fotos-origen-ladera.json` registra para cada una el título, la página, el autor, la licencia, la URL de descarga, las medidas y la huella SHA-256. La página `/cafe/creditos` muestra autor, licencia y enlace de cada foto.

Licencias: CC0 (latte, cortado, gotero), dominio público (secado), CC BY 3.0 (cerezas) y CC BY-SA 3.0 y 4.0 (espresso, escala de tueste). Las CC BY y CC BY-SA exigen atribución, cubierta por la página de créditos.

V4.10.15: las fotos de lugar ahora son de Xalapa, todas de Koffermejia en Commons, descargadas el 8 de diciembre de 2026 y convertidas con Pillow (WebP calidad 70): el tostador del centro de Xalapa en Inicio (`portada`, CC0) y en La carta (`granos`, CC0), un balcón de Xalapa (`balcon`, CC BY-SA 4.0), una calle con el Cofre de Perote al fondo en Visítanos (`cofre`, CC BY-SA 4.0) y una cortadora de café en Origen (`cosecha`, CC0). Sustituyen a las de Inglaterra e Italia (interior, salón, ventana y tostador). Muestran negocios, calles y personas reales de la ciudad, no a Ladera, que es ficticio. Para un cliente real deben sustituirse por fotos propias del negocio.
