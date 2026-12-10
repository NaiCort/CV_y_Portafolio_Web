# Validación de V4.10.18

**Entorno:** Node 26.14.0, Windows 11, 10 de diciembre de 2026. Las suites de navegador corren sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm test` | Código 0: 623 pruebas en 69 archivos. Las 24 nuevas de `v41018-taller` cubren:<br>- el contacto real con `?demo=taller`;<br>- el selector en el encabezado y el encabezado fijo;<br>- la vuelta arriba al cambiar de taller;<br>- la precarga de la foto por taller;<br>- Saira recortada con sus cinco respaldos;<br>- el registro (pendiente, con hora y firma, sin reparaciones, formato de hora);<br>- la orden con registro, «Revisamos y está bien» e impresión;<br>- el escalón de 120 ms solo sin movimiento reducido;<br>- el enlace de Mi garaje;<br>- el motor del mapa sobre `mapaBase` y la textura quitada;<br>- el tablero en su estado final, los tres urgentes, ningún verde, 1 Hz dos veces;<br>- las agujas solo en Vértice;<br>- el disco fijo y decorativo, y sus 60 cuadros con menos de 450 KB;<br>- las siete fotos de los hallazgos: archivos, crédito, huella SHA-256, nota «Foto de ejemplo», la del hallazgo durante la reparación y su lista en Créditos.<br>La prueba de Créditos de `taller.test.jsx` cuenta ahora dos listas (2 y 7 fotos) |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0, 6 de 6:<br>- JavaScript inicial: 93.5 de 94 KB en la portada y 85.8 de 86 KB en las demás rutas (+0.2 KB por la precarga del Taller);<br>- la ruta más pesada: 61.0 de 70 KB, con el trozo de MapLibre excluido por su nombre nuevo |
| `npm run test:browser:taller:v41018` | Código 0: 7 de 7, con axe en los escenarios de página. Ver el detalle abajo |
| `npm run test:browser:taller` | Código 0: 5 de 5 |
| `node scripts/encimados.mjs` en `/taller`, `/taller/consulta` y `/taller/precios`, los dos temas | Solo el falso positivo de siempre: la orden de ejemplo girada de Inicio, de 768 a 1980 px (sus renglones se cruzan en el rectángulo que la contiene, no en pantalla) |
| impeccable `detect` a 390 y 1280 px, Inicio, las dos órdenes y Créditos | Sin hallazgos. Antes de corregir avisó dos cosas, las dos en «Revisamos y está bien»: un borde lateral grueso, y viñetas pintadas como fondo que confundían la medición de contraste |
| `node scripts/cwv.mjs /taller`, `main` y la rama intercalados tres veces | Rosales: 2.68 y 2.51 s en `main` (una medición falló al arrancar), y 2.59, 2.61 y 2.70 s en la rama. CLS de 0.036 a 0.002. Vértice: mediana de 2.75 s en `main` y 2.59 s en la rama, con CLS 0.002. La consulta mide de 2.18 a 2.22 s |
| Peso del Taller, gzip | JavaScript de 31.9 a 33.9 KB y CSS de 7.5 a 9.0 KB, en el trozo diferido (`main` compilado aparte) |

**Qué revisa `test:browser:taller:v41018`:**

- **Encabezado, cambio de taller y tablero,** a 390 px con y sin movimiento y a 1440 px:
  - el tablero espera a entrar en pantalla (o queda quieto con movimiento reducido) y termina con tres urgentes;
  - al bajar, el encabezado se esconde en el teléfono y se queda en 44 px en el escritorio;
  - cambiar a Vértice regresa arriba y trae las agujas;
  - nada se sale del ancho.
- **Inspección digital:** cuatro pasos de registro, uno pendiente, cinco puntos bien. Al imprimir se quitan los botones.
- **Disco de freno:**
  - a 1440 px no bajan cuadros al cargar (a lo más la imagen fija), bajan los 60 al acercarse y gira con la rueda;
  - a 390 px baja solo la imagen fija.
- **Mapa de Vértice:** cuatro marcas y la consola sin avisos ni errores.

## Revisión

- **Capturas en Edge:**
  - el tablero en cinco momentos en los dos temas;
  - la orden con registro y «Revisamos y está bien» en los dos temas;
  - «Precios desde» con el disco;
  - el mapa de Vértice;
  - los cuadros del disco sobre fondo claro y oscuro.
- **Fallos encontrados y corregidos en el camino:**
  - el título de la portada cambiaba de renglones al llegar Saira (`ch`);
  - Llantas se encendía en verde;
  - la textura del bosque avisaba en la consola (también en Brío); la capa queda invisible, como ya se veía;
  - en la revisión de Ian: los urgentes se quedaban en rojo; el número del encabezado se escondía de más en el teléfono; el mapa usaba un `flyTo` que no estaba en la lista;
  - el título del registro tomaba el tamaño de sección;
  - en el render, el material quedaba en una ranura vacía que dejó la operación booleana, y el disco salía gris mate;
  - el presupuesto dejó de excluir MapLibre por el nombre nuevo del trozo.
- **Sin comprobar:** Safari, un teléfono real y la meta de 2.5 s (depende del prerender).
