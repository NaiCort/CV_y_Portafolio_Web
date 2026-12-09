import { FOTOS } from "../data/fotos"

const LICENCIAS = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/deed.es",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/deed.es",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/deed.es",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
}

export default function Creditos() {
  return (
    <section className="l-page-head l-credits" aria-labelledby="l-creditos-titulo">
      <h1 id="l-creditos-titulo" tabIndex={-1}>
        Créditos
      </h1>
      <p className="l-lead">
        Las fotografías vienen de Wikimedia Commons y se muestran reducidas, sin otros cambios. Las
        de lugar son de Xalapa: un tostador, un balcón y una calle de la ciudad, y una cortadora de
        café. No muestran a Ladera, que es ficticio, ni a sus fincas.
      </p>
      <ul className="l-credit-list">
        {Object.entries(FOTOS).map(([id, foto]) => (
          <li key={id}>
            <img
              src={foto.src.replace(".webp", "-640.webp")}
              alt=""
              width={96}
              height={72}
              loading="lazy"
            />
            <div>
              <p>{foto.alt}</p>
              <p className="l-credit-meta">
                <a href={foto.pagina} target="_blank" rel="noopener noreferrer">
                  {foto.autor}, en Wikimedia Commons
                </a>
                <span aria-hidden="true">·</span>
                {LICENCIAS[foto.licencia] ? (
                  <a href={LICENCIAS[foto.licencia]} target="_blank" rel="noopener noreferrer">
                    {foto.licencia}
                  </a>
                ) : foto.licencia === "Public domain" ? (
                  "Dominio público"
                ) : (
                  foto.licencia
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="l-fiction">
        Tipografías Archivo y Source Serif 4, con licencia SIL Open Font License 1.1.
      </p>
      <p className="l-fiction">
        Relieves y mapa de origen: curvas de nivel calculadas de los{" "}
        <a
          href="https://registry.opendata.aws/terrain-tiles/"
          target="_blank"
          rel="noopener noreferrer"
        >
          mosaicos de elevación abiertos de AWS
        </a>{" "}
        (Terrain Tiles). Datos de terreno de México: INEGI, Continental relief, 2016; SRTM y
        GMTED2010, por cortesía del U.S. Geological Survey. El terreno es real; las fincas son
        ficticias.
      </p>
    </section>
  )
}
