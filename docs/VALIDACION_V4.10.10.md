# Validación de V4.10.10

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Las suites y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview` en el puerto 4173.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 510 pruebas en 58 archivos. Nuevas: 15 en `v41010-brio` |
| `npm run build` | Código 0 |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 93.3 KB en la portada y 85.5 KB en las demás rutas, igual que V4.12.6 (todo lo de Brío es diferido) |
| `scripts/verify-gimnasio.mjs` | Código 0: 5 de 5 (320, 390, 768, 1024 y 1440 px), con axe en cada página |
| `npm run audit:encimados` en las once rutas, Cobalto y Distrito | Sin casos fuera de la portada. En la portada, los mismos siete casos que en `main`: textos recortados dentro de la pantalla del teléfono y de la lista de sucursales, que tiene su propio desplazamiento. Revisados en capturas: no se ve nada encimado |
| `npm run audit:cwv` en las once rutas, Cobalto y Distrito | Todas dentro de la meta; ver abajo |

## Carga (laboratorio)

Teléfono de 390 px, CPU 4× más lenta y red 4G lenta. Una medición por ruta y tema; la portada, tres más por lado contra `main`.

| Página | Cobalto | Distrito | CLS |
| --- | --- | --- | --- |
| `/gimnasio` | 2.44 a 2.55 s (`main`: 2.46 a 2.59 s) | 2.51 a 2.56 s | 0.004 |
| `/gimnasio/clases` | 2.40 s | 2.38 s | 0.001 |
| `/gimnasio/planes` | 2.36 s | 2.40 s | 0.004 |
| `/gimnasio/alta` | 2.24 s | 2.25 s | 0.002 |
| `/gimnasio/socio` | 2.07 s | 2.11 s | 0.002 |
| `/gimnasio/coaches` | 2.28 s | 2.26 s | 0.001 |
| `/gimnasio/tienda` | 2.20 s | 2.22 s | 0.001 |
| `/gimnasio/tienda/guantes` | 2.20 s | 2.21 s | 0.003 |
| `/gimnasio/carrito` | 2.14 s | 2.37 s | 0.004 |
| `/gimnasio/primera-visita` | 2.16 s | 2.15 s | 0.002 |
| `/gimnasio/creditos` | 2.12 s | 2.10 s | 0.001 (antes 0.124) |

## Lo que encontraron las pruebas

- **El disco no giraba con CSS:** el marco de la portada tenía `overflow: hidden`, que lo vuelve contenedor de desplazamiento. La línea de tiempo `view()` seguía a ese marco, que nunca se mueve, y la animación se quedaba a la mitad. Con `overflow: clip` recorta igual y gira con la página: de 58° arriba a 133° tras bajar 400 px.
- **Créditos saltaba 0.124** (también en `main`): la foto se encogía de 160 a 100 px al cargar. Corregido; ver `ESTADO_V4.10.10.md`.
- **El selector y el disco a 1024 px:** la caja del disco girado cruzaba el encabezado, pero el círculo no. La suite mide contra el círculo.

## Revisión

- **Videos:** H.264 sin audio. Fuerza 560 × 600, 7.7 s, 187 KB; Combate 640 × 480, 9.4 s, 558 KB; Ciclo 560 × 572, 9.6 s, 712 KB (ffprobe).
- **Variables:** el bloque se generó con un script que cambia cada color fijo por una variable del mismo valor (los de 8 dígitos, por `color-mix` con su transparencia). Las capturas de la portada a 390 y 1440 px, en los dos temas, se ven igual que antes salvo el selector.
- **Sin comprobar en un dispositivo real:** la pantalla encendida y la vibración (probadas con las API simuladas) y el giro del disco en Safari de iOS.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Pedido de Ian del 7/12/2026 («Sí, Brío»; «Sin PWA por ahora»), con la lista fija de `PLAN_V4.8.md` y la investigación `07_Brio.md` |
| G1 Arquitectura | Aprobado | Todo en el navegador, sin servidor. El mapa usa el motor compartido. La política de reserva sale de las mismas constantes que la lógica. `useMovimientoReducido` queda como utilidad común |
| G2 Diseño | Aprobado | Ficha respetada: sin cuentas regresivas ni urgencia falsa, sin neón ni degradados. El disco sigue siendo la firma: barra del alta y visitas del mes. Capturas revisadas en los dos temas |
| G3 Implementación | Aprobado | Lint, formato, 510 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; 0 vulnerabilidades. La política de contenido no cambió. Nada nuevo se guarda ni se envía |
| G5 Accesibilidad | Aprobado | axe sin fallos en los cinco anchos. El selector es un botón con `aria-expanded` y el tema se anuncia al cambiar. Los discos del mes son una lista con nombre; la barra del alta es decorativa (`aria-hidden`) porque el plan ya se dice en el formulario |
| G6 Rendimiento | Aprobado | Presupuesto dentro. Once rutas en la meta en los dos temas; Créditos de 0.124 a 0.001 |
| G7 Publicación | No ejecutado | Ian abre el pull request |
