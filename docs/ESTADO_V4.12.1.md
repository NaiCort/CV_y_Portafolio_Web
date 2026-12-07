# Estado de V4.12.1 · Entrega común

7 de diciembre de 2026. Pedido de Ian: hacer, antes de Ladera, la entrega común pequeña que propuso la investigación de mejoras del mismo día («Sí, entrega común», DEC-038). Rama `claude/entrega-comun-v4.12.1`, desde `main` en 4.12.0.

## Construido

### Tarjetas al compartir por demo

- **El problema:**
  - todas las rutas que no son la portada recibían `dist/app.html`, con el título del CV y sin imagen;
  - WhatsApp, LinkedIn, Facebook y X no ejecutan JavaScript, así que un enlace a Ladera o a Brío se veía como el del CV.
- **Datos:** `src/data/compartir.js` tiene 13 tarjetas con título, descripción, imagen y texto alternativo:
  - el CV y el cotizador;
  - las ocho demos;
  - las tres cabeceras de la Revista (Rubor, Prisma y Umbral), que van antes que su entrada.
- **Imágenes:**
  - JPEG de 1200 × 630, entre 63 y 123 KB cada una, en `public/compartir/`;
  - capturadas de la primera pantalla de cada demo con `npm run compartir:imagenes` (`scripts/compartir-imagenes.mjs`), con movimiento reducido y sin el selector de tema;
  - JPEG y no WebP, porque WhatsApp no siempre muestra WebP en las vistas previas.
- **Compilación:** `scripts/prerender.mjs`:
  - escribe una copia de `app.html` por tarjeta (`dist/compartir/<id>.html`), con su `<title>`, descripción, `og:*`, `twitter:card` grande e imagen (`scripts/compartir.mjs`);
  - no lleva URL canónica, porque el mismo HTML se sirve en las rutas internas de cada demo;
  - la portada y `app.html` usan la tarjeta del CV con la imagen nueva en JPEG;
  - falla si falta una imagen o si `vercel.json` no tiene las mismas reglas, en el mismo orden.
- **Vercel:**
  - `vercel.json` sirve cada copia en su ruta y, salvo el Psicólogo (una sola página), en sus rutas internas (`/cafe/(.*)`), antes de la regla general hacia `app.html`;
  - al cargar, cada demo sigue poniendo su propio título (`usePageMetadata`).
- **Vista previa:** el servidor de `vite preview` ya aplica las reglas de `vercel.json` en orden, la primera que coincide, como Vercel.

### Selector de tema plegado en el teléfono

- **Dónde:** Psicólogo (`ThemeSwitcher`), Brío y Taller (`SelectorTema` de cada uno).
- **Cómo:**
  - en 640 px o menos, el selector es un solo botón redondo de 44 px, con un ícono de paleta y un punto del color elegido;
  - al tocarlo, despliega las opciones y el nombre del tema;
  - se pliega al elegir un tema, con Escape (el foco vuelve al botón) o al tocar fuera;
  - el botón dice el tema elegido («Cambiar estilo: Neblina») y usa `aria-expanded` y `aria-controls`;
  - el nombre del tema se oculta a la vista, no a los lectores de pantalla, para que se siga anunciando el cambio.
- **En pantallas más anchas** no cambia nada: el botón no se muestra.
- **Archivos:** `src/components/PliegueTema.jsx`, `src/hooks/usePliegueTema.js` y las reglas `.demo-tema-pliegue` de `src/index.css`.
- Brío y Taller ya no ocultan el nombre del tema en el teléfono con su propio CSS: lo hace la regla común.

### Calendario (`.ics`)

- `src/lib/ics.js`: una sola utilidad, con `instanteXalapa` para pasar la hora del negocio (UTC−6) a un instante.
- Brío y Taller tenían cada uno su copia; ahora la usan con el mismo archivo de salida (`PRODID` y `UID` de cada demo).
- `src/components/BotonCalendario.jsx`: «Agregar a mi calendario» con aviso para lectores de pantalla.
- **Nuevo en:**
  - **Psicólogo:** en el resultado de la agenda. La llamada dura 15 minutos y la primera sesión 50, en la hora del consultorio. Sin el nombre ni el contacto de quien agenda;
  - **Celosía:** en la visita agendada, una hora en la sala de ventas.

### CV

- Se quitó «CV visual · pronto» y su CSS. El CV visual sigue en `src/data/cv.js` como no disponible y aparecerá cuando tenga archivo.

### Documentos

- V4.12.0 queda como integrada y publicada (pull request #96) en `ESTADO_V4.12.0.md`, `VALIDACION_V4.12.0.md` y `SEGUIMIENTO.md`.
- DEC-038 en `DECISIONES.md`.

## Lo que no entró

- **Compartir (Web Share) e imprimir:** ninguna demo los usa todavía. Se hacen con la primera que los pida (Cotejo, Taller o el cotizador), como utilidades en `src/lib/`.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.1.md](VALIDACION_V4.12.1.md)).
- Desplegado en producción: no; espera el pull request de Ian.

## Pendiente

- **Ian:** abrir el pull request de `claude/entrega-comun-v4.12.1`, revisar la vista previa e integrar.
- **Sin comprobar:**
  - **Tarjetas reales en WhatsApp y LinkedIn:** solo se ven con el sitio publicado. Tras integrar, pegar un enlace de demo en WhatsApp o en el inspector de publicaciones de LinkedIn. WhatsApp guarda en caché la vista previa de un enlace ya compartido.
  - **Reglas por demo en Vercel:** se probaron en la vista previa local, que imita `vercel.json`. En Vercel se confirman en la vista previa del pull request: `/cafe` y `/cafe/carta` deben traer el título de Ladera.
  - **Selector plegado en un teléfono real:** probado con emulación táctil a 390 px.
- **Siguiente entrega:** Ladera (V4.10.9).
