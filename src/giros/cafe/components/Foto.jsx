import { FOTOS } from "../data/fotos"
import { srcsetFoto } from "../portada"

// Fotografía local con medidas fijas para no mover la página al cargar.
export default function Foto({ id, priority = false, className = "", sizes = "100vw" }) {
  const foto = FOTOS[id]
  return (
    <img
      className={`l-foto ${className}`}
      src={foto.src}
      srcSet={srcsetFoto(foto)}
      alt={foto.alt}
      width={foto.w}
      height={foto.h}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  )
}
