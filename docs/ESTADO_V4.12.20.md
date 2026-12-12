# Estado de V4.12.20 · Investigación general al Handbook

12 de diciembre de 2026. Ian revisó la coherencia de los dos repositorios: este muestra proyectos y demos; el Handbook (`NaiCort/Digital-Development-Handbook`) guarda la investigación y las herramientas útiles para cualquier proyecto. Pidió trasladar al Handbook lo que no era de una demo sino de un giro o de herramientas («Move them to Handbook»).

**Versión:** el paquete pasa a 4.12.20. No cambia nada de lo que ve un visitante; en el código solo cambian dos comentarios.

## Trasladado

Se copiaron sin cambiar el texto. En el Handbook llevan una nota de traslado y sus enlaces a este repositorio son absolutos. Rama del Handbook: `claude/investigacion-desde-portafolio` (versión 1.17.0).

| Antes, en este repositorio | Ahora, en el Handbook |
| --- | --- |
| `docs/historial/INVESTIGACION_PSICOLOGO.md` | `research/sitios-por-giro/psicologo-sitio-real.md` |
| `docs/historial/INVESTIGACION_PSICOLOGO_2.md` | `research/sitios-por-giro/psicologo-contenido-ley-etica.md` |
| `docs/historial/INVESTIGACION_PSICOLOGO_DISENO.md` | `research/sitios-por-giro/psicologo-diseno-visual.md` |
| `docs/historial/INVESTIGACION_PSICOLOGO_DISENO_2.md` | `research/sitios-por-giro/psicologo-diseno-ampliado.md` |
| `docs/historial/INVESTIGACION_DESPACHO_2.md` | `research/sitios-por-giro/despacho-contable.md` |
| `docs/REFERENCIAS_DESPACHO.md` | `research/sitios-por-giro/despacho-referencias.md` |
| `docs/INVESTIGACION_GIMNASIO.md` | `research/sitios-por-giro/gimnasio.md` |
| `docs/REFERENCIAS_TALLER.md` | `research/sitios-por-giro/taller-referencias.md` |
| `docs/INVESTIGACION_REVISTA.md` | `research/sitios-por-giro/revista-digital.md` |
| `docs/REFERENCIAS_REVISTA.md` | `research/sitios-por-giro/revista-referencias.md` |
| `docs/INVESTIGACION_CV.md` | `research/sitios-por-giro/portafolios-cv.md` |
| `docs/investigacion-2026-12/01_Herramientas.md` | `research/medios/herramientas-demos-web.md` |
| `docs/investigacion-2026-12/15_Herramientas_Blender.md` | `modelado-y-animacion-3d/herramientas-blender.md` |

En el Handbook, `research/sitios-por-giro/README.md` los reúne por giro y enlaza las fichas de psicología y contabilidad. La lección LES-054 dice que esta investigación va al Handbook desde el inicio.

## Lo que queda aquí

- **Resumen por demo:** las fichas de Psicólogo, Brío, Taller, Cotejo y Revista tienen una sección «Investigación del giro» con lo que tomó cada demo y el enlace al Handbook.
- **Fuentes de datos sensibles (DEC-045):** el Handbook es privado, así que la ficha de Psicólogo conserva una tabla con la fuente de cada dato de ley, salud y dinero que muestra la demo (cédula y publicidad, testimonios, datos sensibles, NOM-004, deducción del SAT, seguros, líneas de crisis, precios). La de Brío conserva la de Profeco. Taller y Cotejo ya tenían sus fuentes en `INVESTIGACION_TALLER.md` e `INVESTIGACION_DESPACHO.md`, que se quedan.
- **Referencias:** índices, fichas, `CLAUDE.md`, el índice de la investigación de diciembre y dos comentarios de código apuntan a la ruta nueva. La prueba `tests/v41214-continuar.test.js` ya no exige el documento 15.

## Corregido de paso

- `FICHA_GIMNASIO.md` y `FICHA_TALLER.md` mencionaban el `ThemeSwitcher` compartido, retirado en V4.12.19.
- `CONTINUAR.md` decía que Vercel no publicaba Cotejo; ya está publicado con la fusión de #118.

## Sin resolver

- **Copia de la skill impeccable:** V4.12.19 la quitó, pero `.claude/README.md` y cuatro agentes de `.claude/agents/` todavía la citan (un enlace roto). Espera la decisión de Ian: restaurar la copia recortada o quitar los agentes.
- **Documentos mixtos** (12, 13 y 14 de la investigación de diciembre y las lecciones de `SEGUIMIENTO.md` §9): mezclan lo general con lo de cada demo. No entraron en este traslado.
