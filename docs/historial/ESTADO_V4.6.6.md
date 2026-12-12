# Estado de V4.6.6 · Despacho contable, confianza

Séptima entrega de Despacho contable, 18 de noviembre de 2026. Base: V4.6.5 en `main` (`41dd3d7`) más la investigación extra ([Handbook: research/sitios-por-giro/despacho-contable.md](https://github.com/NaiCort/Digital-Development-Handbook/blob/main/research/sitios-por-giro/despacho-contable.md)). Responde a las respuestas de Ian a esa investigación (sección 7). Ficha: [FICHA_DESPACHO.md](../FICHA_DESPACHO.md).

## Construido en esta entrega

- **Fotos ilustrativas:** retrato junto a «Con una contadora al frente» y la sala de juntas debajo, de Unsplash, servidas desde el sitio en WebP (`public/despacho/fotos/`), con procedencia y huella en `public/despacho/medios-origen.json`. El pie del retrato dice que la persona no es Elena ni trabaja en Cotejo; Créditos enlaza los originales.
- **Con quién trabajamos más** (portada): profesionistas, ventas en plataformas, comercios y restaurantes, y rentas, con lo que más se ve de cada caso.
- **Guías cortas** (`/despacho/guias` y bloque en la portada): RESICO en cinco minutos, qué hacer con una carta del SAT y la primera declaración anual; cada una termina en una herramienta o servicio.
- **Opiniones de ejemplo** (portada): tres, declaradas como inventadas en la propia sección.
- **Antes de contratarnos** (Precios, antes de cotizar): con quién encajamos y con quién no (declaraciones «en ceros», e.firma, facturas sin operación real).
- **Recordatorio por WhatsApp** (Tu expediente): elegir avisos, activación simulada, ejemplo de los mensajes y desactivar. Se guarda con el expediente y se borra desde el aviso de privacidad.

## Implementado, verificado y desplegado

- Implementado y verificado en pruebas: sí (ver [VALIDACION_V4.6.6.md](VALIDACION_V4.6.6.md)).
- Desplegado en producción: no; pendiente de pull request, vista previa y visto bueno de Ian.

## Qué revisar en la vista previa

1. Portada en el teléfono: fotos con su pie, especialidades, guías y opiniones.
2. Una guía desde la portada.
3. Precios: «Antes de contratarnos» antes de la cotización.
4. Tu expediente: activar y desactivar el recordatorio.
