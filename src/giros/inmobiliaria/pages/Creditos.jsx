// Créditos de Celosía (DEC-036): render propio, panoramas CC0 de Poly Haven, tipografías OFL y
// bibliotecas MIT. El registro con huellas está en public/inmobiliaria/medios-origen.json.
const PANORAMAS = [
  {
    espacio: "Estancia y cocina",
    titulo: "Kiara Interior",
    autor: "Greg Zaal",
    url: "https://polyhaven.com/a/kiara_interior",
  },
  {
    espacio: "Recámara",
    titulo: "Relax Inn Seaview Suite",
    autor: "Dario Barresi (fotografía) y Jenelle van Heerden (procesado)",
    url: "https://polyhaven.com/a/relax_inn_seaview_suite",
  },
  {
    espacio: "Baño",
    titulo: "Modern Bathroom",
    autor: "Adrian Kubasa",
    url: "https://polyhaven.com/a/modern_bathroom",
  },
]

export default function Creditos() {
  return (
    <section className="cel-seccion" aria-labelledby="cel-creditos">
      <div className="cel-wrap cel-creditos">
        <h1 id="cel-creditos" tabIndex={-1}>
          Créditos
        </h1>
        <h2>Torre</h2>
        <p>
          Modelo y 24 vistas renderizadas con Blender para esta demo, sin texturas descargadas. La
          torre no existe.
        </p>
        <h2>Interiores del recorrido 360°</h2>
        <p>
          Panoramas de Poly Haven con licencia CC0 (dominio público), reducidos a WebP. Son un
          interior de referencia, no fotografías de Celosía.
        </p>
        <ul>
          {PANORAMAS.map((p) => (
            <li key={p.url}>
              {p.espacio}: «
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.titulo}
              </a>
              », de {p.autor}.
            </li>
          ))}
        </ul>
        <h2>Tipografías</h2>
        <p>
          Archivo (Omnibus-Type) y Literata (TypeTogether), con licencia SIL Open Font License 1.1,
          servidas desde este sitio.
        </p>
        <h2>Bibliotecas</h2>
        <p>
          Photo Sphere Viewer y su plugin de marcadores (Damien Sorel) y three.js, con licencia MIT.
          Se descargan solo al abrir el recorrido.
        </p>
      </div>
    </section>
  )
}
