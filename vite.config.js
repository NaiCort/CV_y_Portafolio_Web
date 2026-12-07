import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import fs from "node:fs"
import path from "node:path"
import process from "node:process"

// Convierte un `source` de vercel.json («/(.*)», «/assets/(.*)») en una expresión regular: los
// grupos entre paréntesis se copian tal cual y el resto se toma como texto literal. Basta para los
// patrones que usa este proyecto; si se agregan nombres con «:», hay que ampliarlo.
function patronVercel(source) {
  let re = ""
  for (let i = 0; i < source.length; i++) {
    if (source[i] === "(") {
      const fin = source.indexOf(")", i)
      re += source.slice(i, fin + 1)
      i = fin
    } else re += source[i].replace(/[.*+?^${}|[\]\\/]/g, "\\$&")
  }
  return new RegExp(`^${re}$`)
}

const vercel = JSON.parse(fs.readFileSync(path.resolve("vercel.json"), "utf8"))
const encabezados = (vercel.headers ?? []).map((h) => ({
  patron: patronVercel(h.source),
  valores: h.headers,
}))
const reescrituras = (vercel.rewrites ?? []).map((r) => ({
  patron: patronVercel(r.source),
  destino: r.destination,
}))

// En la vista previa, como en Vercel (vercel.json): la portada usa el HTML prerenderizado y las
// demás rutas el HTML vacío de la aplicación (dist/app.html, scripts/prerender.mjs), con los mismos
// encabezados de seguridad y caché (V4.10.3). Desde V4.10.4 la política de contenido completa va
// aplicada en vercel.json. Si algún día se prueba un cambio como «solo en reporte», CSP_ESTRICTA=1
// lo aplica de verdad aquí, para ver en las pruebas de navegador que no bloquea nada antes de
// activarlo (docs/SEGURIDAD.md).
const rutasDeAplicacion = {
  name: "rutas-de-aplicacion",
  configurePreviewServer(server) {
    const estricta = process.env.CSP_ESTRICTA === "1"
    server.middlewares.use((req, res, next) => {
      const ruta = req.url.split("?")[0]
      const politicas = []
      for (const { patron, valores } of encabezados) {
        if (!patron.test(ruta)) continue
        for (const { key, value } of valores) {
          if (key === "Content-Security-Policy") politicas.unshift(value)
          else if (key === "Content-Security-Policy-Report-Only" && estricta) politicas.push(value)
          else res.setHeader(key, value)
        }
      }
      if (politicas.length) res.setHeader("Content-Security-Policy", politicas)
      // Reescrituras de vercel.json en orden, la primera que coincide (V4.12.1): las tarjetas al
      // compartir de cada demo (dist/compartir/<id>.html) y, al final, dist/app.html. Como en
      // Vercel, un archivo que existe se sirve tal cual; aquí basta con saltar las rutas con
      // extensión.
      if (ruta !== "/" && !path.extname(ruta)) {
        const regla = reescrituras.find(({ patron }) => patron.test(ruta))
        const destino = regla && path.join(server.config.build.outDir, regla.destino)
        if (destino && fs.existsSync(destino)) req.url = regla.destino
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), rutasDeAplicacion],
  // scripts/prerender.mjs lee el manifiesto para precargar en la portada el código y el CSS del CV
  // (V4.10.6) y luego lo borra: no se publica.
  build: { manifest: true },
  // Vercel Speed Insights solo en las compilaciones de Vercel (V4.12.3, src/main.jsx). Vercel
  // define VERCEL=1 al compilar y, con Speed Insights activado, la configuración del cliente en
  // VERCEL_OBSERVABILITY_CLIENT_CONFIG; aquí se copia tal cual al código.
  define: {
    __SPEED_INSIGHTS__: JSON.stringify(process.env.VERCEL === "1"),
    __SPEED_INSIGHTS_CONFIG__: JSON.stringify(process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG ?? ""),
  },
})
