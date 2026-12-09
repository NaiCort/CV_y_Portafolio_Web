# Validación de V4.10.16

**Entorno:** Node 26.14.0, Windows 11, 9 de diciembre de 2026. Suites de navegador sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 586 pruebas en 67 archivos. Nuevas en `v41016-brio` (16): imagen divisoria (decorativa, diferida, cuatro anchos de menos de 100 KB, antes de los planes; escala ligada a su línea de tiempo de vista; registro de origen en dominio público y crédito); franja fija con el encabezado, el menú y el selector de tema; anclas bajo el encabezado; bloqueo en `<html>` con una ventana abierta; Ladera y Brío con el mismo hook; `useAlInicio` (misma página, otra página, con ancla); odómetro con la cifra entera como texto y la tira de las unidades conservada; tipografía cinética solo con CSS y quieta con movimiento reducido; franja del pase; nombre de transición de la reserva y `data-sesion` en cada fila; `flyTo` de 800 ms y `jumpTo`; Anybody recortada |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0: 93.4 de 94 KB en la portada y 85.6 de 86 KB en las demás rutas, sin cambio; la ruta más pesada, 61.0 de 70 KB |
| `npm run test:browser:gimnasio` | Código 0: 5 de 5 (320 a 1440 px, con axe en cada página), dos corridas seguidas |
| `npm run test:browser:gimnasio:v41016` | Código 0: 12 de 12 (390 px con y sin movimiento, 1440 px), dos corridas seguidas. Fuente nueva cargada y la anterior no; «Entrena» a 112 % en reposo y a 62 % al bajar (112 % con movimiento reducido), sin cambiar de alto ni mover el aforo; encabezado a 44 px, oculto al bajar en el teléfono y de vuelta al subir; franja del pase recortada al asomar y abierta después (sin recorte con movimiento reducido); axe a 1440 px; odómetro con reloj simulado de 9:00 a 10:00, transición de 200 ms (0 s reducido) y cada tira en su dígito; una transición de vista al abrir y otra al cerrar la reserva, y una de la tarjeta de Inicio a Clases (ninguna con movimiento reducido); encabezado en su lugar con la ventana abierta; Clases, el logotipo y «Sucursales» desde su ancla vuelven a su inicio; imagen divisoria de orilla a orilla, a escala 1.2 al asomar y 1 ya dentro (sin escala con movimiento reducido) |
| `npm run test:browser:cafe:v41015` | Código 0: 9 de 9 (Ladera usa ahora el hook común) |
| `node scripts/cwv.mjs` en `/gimnasio`, Clases, Planes y Socio, Cobalto y Distrito | Código 0. CLS de 0.001 a 0.004 |
| `main` y la rama intercalados, cuatro veces, Cobalto | Medianas de LCP iguales: portada 2.26 y 2.25 s, Planes 2.20 y 2.20 s, Clases 2.16 y 2.18 s; mismo CLS |
| Desplazamiento a 390 px con la CPU cuatro veces más lenta | Mediana de 8.3 ms por cuadro en las dos; máximo de 10.3 ms en la rama y 9.2 ms en `main` |
| `node scripts/encimados.mjs` en las cuatro rutas de arriba, Cobalto y Distrito | En la portada, seis de los siete casos conocidos de V4.10.10 (textos recortados dentro de la pantalla del teléfono y de la lista de sucursales). El séptimo, a 390 px, desaparece: la imagen divisoria separa el teléfono del título de los planes. Ninguno en las demás |
| `node scripts/cwv.mjs /gimnasio` con la imagen divisoria, tres veces por tema | De 2.22 a 2.26 s en Cobalto y de 2.19 a 2.22 s en Distrito, CLS 0.004; la foto carga diferida y no es el elemento más grande |
| `node scripts/encimados.mjs` en Alta, Coaches, Tienda, un producto, Carrito, Primera visita y Créditos, Cobalto y Distrito | 0 casos con problemas |

## Revisión

- **Capturas** en Edge a 1440 y 390 px: encabezado pegado y su línea al despegarse; en el teléfono, oculto al bajar y de vuelta al subir; disco de la portada bajo el encabezado; franja del pase a medio abrir y abierta; ventana de reserva a medio camino desde su fila y desde la tarjeta de Inicio; aforo rodando.
- **Fallos encontrados y corregidos en el camino:**
  - con una ventana abierta el encabezado se iba detrás del velo;
  - las tarjetas de planes del teléfono se movían al aparecer el encabezado;
  - la sangría del pase cortaba el texto a 390 px;
  - la compresión de «Entrena» pasaba detrás del encabezado en el escritorio;
  - la suite completa elegía lugar mientras corría la transición;
  - la imagen divisoria no llegaba al borde derecho, el título de los planes quedaba pegado a ella en el teléfono y en Distrito el fondo de los planes la tapaba.
- **Sin comprobar:** Safari y un teléfono real (pantalla encendida, vibración, disco, tipografía cinética y transiciones de vista).
