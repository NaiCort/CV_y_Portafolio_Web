// Imágenes de las tarjetas al compartir (V4.12.1, DEC-038): captura la primera pantalla de cada
// entrada de src/data/compartir.js a 1200 × 630 y la guarda en public/compartir/<id>.jpg.
// Se ejecuta a mano cuando cambia la portada de una demo, sobre la vista previa de producción:
//   COMPARTIR_SIN_IMAGENES=1 npm run build   (la primera vez, cuando aún faltan imágenes)
//   npm run preview   (en otra terminal)
//   npm run compartir:imagenes
// DEMO_BASE_URL cambia la dirección (por omisión http://127.0.0.1:4173) y DEMO_BROWSER_CHANNEL=msedge
// usa el Edge instalado. Movimiento reducido: la captura no depende de cuándo termina una animación.
// Se ocultan el selector de tema, la marca de agua y los avisos flotantes: en una tarjeta pequeña
// tapan la demo y no dicen nada.
import fs from "node:fs/promises"
import path from "node:path"
import { chromium } from "playwright"
import { IMAGEN_ALTO, IMAGEN_ANCHO, TARJETAS } from "../src/data/compartir.js"

const BASE = process.env.DEMO_BASE_URL || "http://127.0.0.1:4173"
const salida = path.resolve(import.meta.dirname, "..", "public", "compartir")
const solo = process.argv[2]?.split(",")

const OCULTOS = [".demo-theme-switcher", ".demo-watermark", "[data-compartir-oculto]"]

await fs.mkdir(salida, { recursive: true })
const browser = await chromium.launch(
  process.env.DEMO_BROWSER_CHANNEL ? { channel: process.env.DEMO_BROWSER_CHANNEL } : {},
)
try {
  for (const t of TARJETAS) {
    if (solo && !solo.includes(t.id)) continue
    const ctx = await browser.newContext({
      viewport: { width: IMAGEN_ANCHO, height: IMAGEN_ALTO },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    })
    const page = await ctx.newPage()
    await page.goto(`${BASE}${t.ruta}`, { waitUntil: "networkidle" })
    await page.addStyleTag({
      content: `${OCULTOS.join(", ")} { display: none !important; }`,
    })
    await page.evaluate(() => document.fonts.ready)
    // Las animaciones de entrada terminan antes; las largas (la Revista) no se esperan más de 5 s.
    await page
      .waitForFunction(
        () =>
          document
            .getAnimations()
            .every(
              (a) => a.playState !== "running" || a.effect?.getTiming().iterations === Infinity,
            ),
        null,
        { timeout: 5000 },
      )
      .catch(() => {})
    await page.waitForTimeout(300)
    const archivo = path.join(salida, `${t.id}.jpg`)
    await page.screenshot({ path: archivo, type: "jpeg", quality: 82 })
    const { size } = await fs.stat(archivo)
    console.log(`${t.id.padEnd(13)} ${t.ruta.padEnd(16)} ${(size / 1024).toFixed(0)} KB`)
    await ctx.close()
  }
} finally {
  await browser.close()
}
