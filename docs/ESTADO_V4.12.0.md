# Estado de V4.12.0 · Celosía, showroom inmobiliario

7 de diciembre de 2026. Pedido de Ian: una demo de showroom inmobiliario a partir del análisis del video de Paraíso del Urubó y Nommad Labs. Debe tener:
- torre que gira al arrastrar;
- pisos y unidades con estado;
- recorrido 360°;
- plan de pagos.

Sirve también para probar si el showroom se puede vender como servicio en México. Se construye ya, como V4.12.0, en la rama `claude/showroom-v4.12.0`. Es una excepción al orden (DEC-034): Ladera (V4.10.9) y V4.11 siguen después, sin cambios.

## Construido

- **Ficha de identidad:** `docs/FICHA_INMOBILIARIA.md`.
  - Concepto «Celosía»: torre ficticia en Las Ánimas, Xalapa, con lamas ocre en la fachada.
  - Paleta Cal, Basalto, Toba y Ocre.
  - Archivo extendida y Literata.
  - Estados, movimiento, anclas y patrones prohibidos, entre ellos cualquier consejo de inversión.
- **Demo en `/inmobiliaria`** (`src/giros/inmobiliaria/`):
  - **Inicio.**
    - Torre renderizada con Blender en 24 vistas, una cada 15°. Gira al arrastrar, con los botones o con el control deslizante, y nunca gira sola.
    - La silueta de cada piso, proyectada desde la cámara, se señala y se toca sobre la imagen.
    - Lista de pisos con lo disponible y ficha del piso elegido.
    - Tabla de tipos y avance de obra.
  - **Piso** (`/inmobiliaria/piso/:n`): plano SVG generado desde los datos, con el estado de cada departamento, su leyenda y su tabla.
  - **Departamento** (`/inmobiliaria/depa/:id`):
    - precio, datos y plano resaltado;
    - recorrido 360° con tres cuartos;
    - plan de pagos con cuatro esquemas;
    - apartado simulado en cinco estados;
    - visita a la sala de ventas.
  - **Créditos** (`/inmobiliaria/creditos`): torre, panoramas con autor y enlace, tipografías y bibliotecas.
- **Datos:**
  - 12 pisos y 44 departamentos: cuatro tipos en los pisos 1 a 10 y dos penthouses en los pisos 11 y 12;
  - la superficie se calcula del polígono de cada tipo;
  - el precio sube con el piso.
  - El inventario sale de una semilla fija, así que es el mismo en cada visita, y cada piso conserva al menos un departamento disponible.
  - Lo que aparta quien visita se guarda solo en su navegador, con un folio de ejemplo sin datos personales.
- **Recorrido 360°** (DEC-035):
  - Photo Sphere Viewer 5.15.1 con su plugin de marcadores, sobre three 0.185.1, todo MIT. Ian aprobó instalarlos.
  - Se descarga solo al abrir el recorrido, en un trozo aparte (`visor360`).
  - Sin WebGL, avisa y ofrece la imagen plana.
  - Funciona con la política de contenido aplicada y sin errores en la consola.
- **Imágenes** (DEC-036):
  - La torre es un render propio, sin texturas descargadas.
  - Los interiores son tres panoramas CC0 de Poly Haven, presentados como «interior de referencia».
  - Registro con autor, licencia y huella SHA-256 de los 31 archivos en `public/inmobiliaria/medios-origen.json`.
- **Comercial:**
  - «Cotiza un sitio como este» con el identificador `celosia`.
  - Punto de partida en el catálogo del cotizador: páginas, galería, WhatsApp y formulario; la opción recomendada agrega calculadora y citas.
  - La función «Recorrido 360°» con precio propio queda propuesta para V4.11 (DEC-037).
- **Portafolio:** Celosía entra al catálogo de demos con su miniatura. «Siete demos» pasa a «ocho» en el CV, la portada y las metaetiquetas.
- **Tipografías de respaldo medidas sobre la página:**
  - Archivo resultó 14 % más ancha que la medida de 86.2 % que usaban otras demos, así que el respaldo de Arial pasa a 98.4 %.
  - Los títulos extendidos al 118 % tienen su propio respaldo ancho, al 127.1 %.
  - Sin estos ajustes, la ficha de un departamento saltaba al llegar la tipografía (CLS 0.168) y Créditos también (0.199). Con ellos, ninguna ruta pasa de 0.001.
- **Herramientas:**
  - `scripts/inmobiliaria/torre-blender.py`, el modelo y el render de la torre, con los pasos para publicar las vistas y las siluetas;
  - el presupuesto mide aparte el trozo del visor (185 KB);
  - `audit:cwv` y `audit:encimados` aceptan `DEMO_BROWSER_CHANNEL`, como las suites;
  - suite nueva `npm run test:browser:inmobiliaria`.
- **Pruebas:**
  - `tests/v4120-inmobiliaria.test.jsx` (17 pruebas): datos, siluetas, registro de medios, inventario, pagos, visita, catálogo, Inicio, giro, piso, apartado, vendido, recorrido sin WebGL y visita;
  - `scripts/verify-inmobiliaria.mjs`: cinco anchos y cinco rutas, con arrastre, toque, recorrido, pagos, apartado y visita.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.12.0.md](VALIDACION_V4.12.0.md)).
- Desplegado en producción: no; espera la revisión de Ian en la vista previa.

## Pendiente

- **Ian:**
  - abrir el pull request de `claude/showroom-v4.12.0`;
  - revisar la vista previa en su teléfono y en Edge;
  - integrar.
- **Sin comprobar:** arrastre con el dedo en un teléfono real (la suite toca, pero arrastra solo con el ratón); el recorrido 360° en un Android de gama baja.
- **V4.11:** decidir el precio de la función «Recorrido 360°» (DEC-037).
- **Siguiente entrega:** Ladera (V4.10.9). Antes de medir sus respaldos, conviene revisar la medida de Archivo: es la misma que aquí resultó 14 % angosta.
