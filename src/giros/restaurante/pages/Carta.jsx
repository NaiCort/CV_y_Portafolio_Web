import { useRef } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { ArrowUpRight, Search, MapPin } from "lucide-react"
import {
  CATEGORIES,
  DIETS,
  categoryFromParam,
  menuForPoint,
  money,
  normalizeSearch,
} from "../data/menu"
import { allergens, dietLabel, dietaryTag, nutrition } from "../data/order"
import { localLabel } from "../data/locations"
import { useRestaurant } from "../state/context"
import PhotoGallery from "../components/PhotoGallery"
import useReacomodo from "../hooks/useReacomodo"

// V4.10.13: «Evitar» quita los platos cuya receta base declara ese alérgeno (datos de ejemplo). No
// promete un plato libre del alérgeno: el aviso de contacto cruzado acompaña al filtro (DEC-045,
// fuentes en docs/INVESTIGACION_PATIO12.md).
const AVOID = ["Leche", "Huevo", "Trigo"]

export default function Carta({ onChoose, onChangeLocal }) {
  const { state } = useRestaurant()
  const [params, setParams] = useSearchParams()
  const searchInput = useRef(null),
    content = useRef(null)
  const category = categoryFromParam(params.get("categoria"))
  const diet = DIETS.some(([id]) => id === params.get("preferencia"))
    ? params.get("preferencia")
    : "all"
  const avoid = AVOID.includes(params.get("evitar")) ? params.get("evitar") : ""
  const search = params.get("buscar") || ""
  const query = normalizeSearch(search)
  const menu = menuForPoint(state.pointId)
  // V4.10.14: al filtrar, los platos se deslizan a su lugar nuevo (hooks/useReacomodo.js).
  const reacomodar = useReacomodo([state.pointId, category, diet, avoid, query].join("|"))
  const update = (key, value, fallback = "", replace = true) => {
    reacomodar()
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value === fallback || !value) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace },
    )
  }
  const changeCategory = (value) => {
    update("categoria", value, "Todo", false)
    content.current?.scrollIntoView({ block: "start", behavior: "instant" })
  }
  const filtered = menu.filter(
    (item) =>
      (category === "Todo" || item.category === category) &&
      (diet === "all" ||
        dietaryTag(item) === diet ||
        (diet === "vegetarian" && dietaryTag(item) === "vegan")) &&
      (!avoid || !allergens(item).split(", ").includes(avoid)) &&
      normalizeSearch(
        `${item.name} ${item.description} ${item.ingredients.map((ingredient) => ingredient.name).join(" ")}`,
      ).includes(query),
  )
  const groups = CATEGORIES.slice(1)
    .map((label) => ({ label, products: filtered.filter((item) => item.category === label) }))
    .filter((group) => group.products.length)
  const categoryCount = (label) =>
    label === "Todo" ? menu.length : menu.filter((item) => item.category === label).length
  return (
    <section className="r-menu-section r-carta-page" id="carta">
      <div className="r-section-head">
        <div>
          <h1 tabIndex={-1}>
            La carta,
            <br />
            sin vueltas.
          </h1>
        </div>
        <p>
          Desde el desayuno hasta la sobremesa.
          <br />
          Precios de ejemplo en MXN en ambos países.
        </p>
      </div>
      <div className="r-carta-local">
        <MapPin size={20} aria-hidden="true" />
        <p>
          <strong>Carta de {localLabel(state.pointId)}</strong>
          <span>Una base común y un sabor propio de este local.</span>
        </p>
        <button type="button" className="r-text-button" onClick={onChangeLocal}>
          Cambiar local de la carta <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="r-browse-layout">
        {/* V4.10.13: en el teléfono y la tableta, las categorías son píldoras que se quedan pegadas
            bajo el encabezado; la carta mide más de 12,000 px y así se cambia de categoría sin
            volver arriba. En escritorio sigue la lista lateral. */}
        <div className="r-category-chips" role="group" aria-label="Categoría de la carta">
          {CATEGORIES.map((label) => (
            <button
              type="button"
              key={label}
              aria-label={label}
              aria-pressed={category === label}
              onClick={(event) => {
                event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" })
                changeCategory(label)
              }}
            >
              {label}
              <span className="r-category-count" aria-hidden="true">
                {categoryCount(label)}
              </span>
            </button>
          ))}
        </div>
        <aside className="r-browse-sidebar r-carta-sidebar" aria-label="Categorías de la carta">
          <div className="r-sidebar-desktop">
            <h2>Categorías</h2>
            <div className="r-category-list" role="group" aria-label="Filtrar carta por categoría">
              {CATEGORIES.map((label) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  aria-pressed={category === label}
                  onClick={() => changeCategory(label)}
                >
                  <span>{label}</span>
                  <span className="r-category-count" aria-hidden="true">
                    {categoryCount(label)}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <p className="r-sidebar-note">
            «Sabores de la región» cambia con el local. Las recetas y sus cifras son de
            demostración.
          </p>
        </aside>
        <div ref={content} className="r-browse-content r-carta-content">
          <div className="r-menu-tools">
            <label className="r-search">
              <Search size={18} aria-hidden="true" />
              <span className="r-sr-only">Buscar en la carta</span>
              <input
                ref={searchInput}
                type="search"
                placeholder="¿Qué se te antoja?"
                value={search}
                onChange={(event) => update("buscar", event.target.value)}
              />
            </label>
            <label className="r-diet-filter">
              Preferencia
              <select
                aria-label="Preferencia"
                value={diet}
                onChange={(event) => update("preferencia", event.target.value, "all")}
              >
                {DIETS.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="r-diet-filter">
              Evitar
              <select
                aria-label="Evitar"
                value={avoid}
                onChange={(event) => update("evitar", event.target.value)}
              >
                <option value="">Nada en particular</option>
                {AVOID.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {avoid && (
            <p className="r-avoid-note">
              Platos sin {avoid.toLowerCase()} en su receta base de ejemplo. La cocina comparte
              superficies y utensilios: con una alergia, confirma con el local antes de pedir.
            </p>
          )}
          <p className="r-menu-count" role="status">
            {filtered.length} {filtered.length === 1 ? "opción" : "opciones"}
            {category !== "Todo" ? ` · ${category}` : ""}
            {avoid ? ` · sin ${avoid.toLowerCase()}` : ""}
            {search ? ` · búsqueda: ${search}` : ""} · {localLabel(state.pointId)}
          </p>
          <div className="r-menu-results">
            {filtered.length ? (
              <div className="r-menu-list">
                {groups.map((group) => (
                  <section
                    key={group.label}
                    className="r-menu-group"
                    aria-labelledby={`categoria-${CATEGORIES.indexOf(group.label)}`}
                  >
                    <div className="r-menu-group-head">
                      <h2 id={`categoria-${CATEGORIES.indexOf(group.label)}`}>{group.label}</h2>
                      <span>
                        {group.products.length}{" "}
                        {group.products.length === 1 ? "opción" : "opciones"}
                      </span>
                    </div>
                    {group.label === "Sabores de la región" && (
                      <p className="r-region-intro">
                        Una propuesta para {localLabel(state.pointId)}. Cambia de local para
                        descubrir otra especialidad; la carta común se conserva.
                      </p>
                    )}
                    {group.label === "Vinos, cervezas y cocteles" && (
                      <p className="r-region-intro">
                        Selección ficticia de bebidas con alcohol. Aquí no se vende ni se sirve
                        alcohol.
                      </p>
                    )}
                    <div className="r-dish-grid">
                      {group.products.map((item) => {
                        const info = nutrition(item)
                        return (
                          <article key={item.id} className="r-menu-item" data-product={item.id}>
                            <PhotoGallery product={item} compact />
                            <div className="r-item-copy">
                              <div className="r-item-title">
                                <h3>{item.name}</h3>
                                <strong>{money(item.price)}</strong>
                              </div>
                              <p>{item.description}</p>
                              <p className="r-card-nutrients">
                                {info.protein} g proteína · {info.carbs} g carbohidratos ·{" "}
                                {info.fat} g grasas · {info.kcal} kcal de ejemplo
                              </p>
                              <span className="r-menu-tag">{dietLabel(dietaryTag(item))}</span>
                              {item.pointIds && (
                                <span className="r-menu-tag r-region-tag">Solo en este local</span>
                              )}
                              <button
                                type="button"
                                className="r-text-button"
                                aria-label={`Elegir ${item.name}`}
                                onClick={(event) =>
                                  onChoose(
                                    item,
                                    event.currentTarget
                                      .closest(".r-menu-item")
                                      .querySelector(".r-gallery-frame"),
                                  )
                                }
                              >
                                Ver y personalizar <ArrowUpRight size={16} aria-hidden="true" />
                              </button>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="r-empty-search">
                <h2>No encontramos ese antojo.</h2>
                <p>
                  {avoid
                    ? `En ${category === "Todo" ? "esta carta" : category.toLowerCase()} no hay platos sin ${avoid.toLowerCase()} en la receta base. Prueba otra categoría.`
                    : "Prueba con “pasta”, “pollo” o una categoría diferente."}
                </p>
                <button
                  type="button"
                  className="r-secondary-button"
                  onClick={() => {
                    setParams({}, { replace: true })
                    searchInput.current?.focus({ preventScroll: true })
                  }}
                >
                  Ver toda la carta
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="r-menu-foot">
        <p>
          Ingredientes, nutrientes y alérgenos ficticios. Los filtros describen la receta base; los
          cambios se detallan en cada producto. Las fotos ilustran el plato base y no cambian con
          los ingredientes.
        </p>
        <Link to="/restaurante/pedido" className="r-text-button">
          Revisar mi pedido <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
