# Validación de V4.12.1

**Entorno:** Node 26.14.0, Windows 11, 7 de diciembre de 2026. Cada comando se comprobó con su propio código de salida. Las suites y las auditorías corrieron sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview` en el puerto 4173.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npm run format:check` | Código 0 con `--end-of-line auto` (en Windows falla solo por CRLF; en CI no aplica) |
| `npm audit --omit=dev --audit-level=high` | Código 0: 0 vulnerabilidades. Sin dependencias nuevas |
| `npm test` | Código 0: 457 pruebas en 53 archivos. Nuevas: 6 en `v4121-compartir`, 3 en `v4121-pliegue` y 7 en `v4121-ics` |
| `npm run build` | Código 0: portada y 12 tarjetas en `dist/compartir/` |
| `npm run audit:presupuesto` | Código 0. JavaScript inicial: 84.6 KB en la portada y 76.9 KB en las demás rutas (antes 76.8). CSS inicial de las demás rutas: 5.6 KB |
| `npm run test:browser:cv` | Código 0: 5 de 5. A 1440 px, además, las 13 tarjetas en su ruta y en una ruta interna, y cada imagen servida como JPEG |
| `npm run test:browser` (Psicólogo) | Código 0: 18 de 18. Nuevo escenario del selector plegado a 390 px; la agenda descarga el `.ics` |
| `npm run test:browser:gimnasio` | Código 0: 5 de 5 (ver «Prueba de Brío») |
| `npm run test:browser:taller` | Código 0: 5 de 5 |
| `npm run test:browser:inmobiliaria` | Código 0: 5 de 5 |
| `npm run audit:encimados` en `/`, `/psicologo`, `/gimnasio`, `/taller` y `/inmobiliaria` | Portada, Psicólogo y Celosía sin casos. Brío y Taller: 11 avisos, **idénticos a los del sitio publicado** (ver abajo) |

## Revisión visual

- **Imágenes de las 13 tarjetas:** revisadas en una hoja de contacto. El aviso «Demo interactiva» de la barra superior se dejó a propósito, porque dice que es una demo y no tapa nada.
- **Selector plegado a 390 px:** revisado plegado y abierto en Psicólogo, Brío y Taller. Plegado ocupa un botón de 44 px; en Taller queda sobre la barra de Llamar, WhatsApp y Agendar.

## Prueba de Brío

La suite elegía siempre el segundo día para la evaluación gratuita con Rafa. El 8/12/2026 Rafa no tiene ninguna hora libre (calculado con `horasLibres`), así que la suite fallaba ese día sin relación con esta entrega. Ahora elige el primer día, desde el segundo, que tenga una hora libre. No cambió la demo.

## Textos encimados de Brío y Taller

El detector da en el sitio publicado (`main`, V4.12.0) los mismos 11 casos que en esta rama:
- Brío: clases y aforo junto a «Próximas clases» y el mapa que carga;
- Taller: las partidas del presupuesto de ejemplo.

Ninguno toca el selector de tema. Se revisan en la lista fija de cada demo (V4.10), como pide el plan.

## Puertas del handbook (G0 a G7)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| G0 Producto | Aprobado | Decisión de Ian del 7/12/2026 (DEC-038), a partir de la investigación de mejoras |
| G1 Arquitectura | Aprobado | Las tarjetas son HTML estático por ruta, sin servidor; la compilación comprueba que `vercel.json` coincida con los datos. Utilidades comunes en `src/lib/` y `src/components/` |
| G2 Diseño | Aprobado | Selector plegado revisado a 390 px en las tres demos; imágenes revisadas |
| G3 Implementación | Aprobado | Lint, formato, 457 pruebas, compilación y presupuesto |
| G4 Seguridad | Aprobado | Sin dependencias nuevas; 0 vulnerabilidades. La política de contenido no cambió y las suites no ven mensajes suyos. El `.ics` se arma en el navegador y no lleva datos de quien agenda |
| G5 Accesibilidad | Aprobado | axe sin fallos en las suites. El botón plegado tiene nombre con el tema elegido, `aria-expanded` y `aria-controls`; Escape devuelve el foco; el cambio de tema se sigue anunciando |
| G6 Rendimiento | Aprobado | Presupuesto dentro (+0.1 KB en las demás rutas). Las imágenes de las tarjetas solo las piden las redes |
| G7 Publicación | No ejecutado | Ian abre el pull request e integra. Las tarjetas se confirman en WhatsApp o LinkedIn con el sitio publicado |
