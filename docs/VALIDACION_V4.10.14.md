# Validación de V4.10.14

**Entorno:** Node 26.14.0, Windows 11, 8 de diciembre de 2026. Suites de navegador sobre Edge (`DEMO_BROWSER_CHANNEL=msedge`) contra `vite preview`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Código 0 |
| `npx prettier --check . --end-of-line auto` | Código 0 |
| `npm test` | Código 0: 556 pruebas en 64 archivos. Nueva: el punto de enfoque en `v41014-patio` |
| `npm run build` | Código 0 |
| `npm run test:browser:restaurante:v424` | Código 0: 7 de 7. Ahora exige `object-fit: cover` en las fotos de la Carta |

## Revisión

- **Hojas de contacto** de las 48 fotos recortadas por el centro en 4:3 y 1:1: el plato queda completo o casi en 46; el vino y el café llevan enfoque propio.
- **Capturas antes y después** de la Carta a 1440 y 390 px, y del diálogo del plato (hamburguesa, foto vertical) a 1280 y 390 px: sin franjas vacías.
