// V4.10.15: aviso sonoro opcional del temporizador, hecho con Web Audio (un oscilador y una
// envolvente de volumen; sin archivos de audio). Está apagado hasta que la persona lo enciende,
// y ese mismo toque crea o reanuda el AudioContext, porque los navegadores solo dejan sonar audio
// después de un gesto. Un tono corto al cambiar de paso; dos, de grave a agudo, al terminar.
let contexto = null

export function encenderSonido() {
  if (typeof window === "undefined") return false
  const Contexto = window.AudioContext || window.webkitAudioContext
  if (!Contexto) return false
  contexto ??= new Contexto()
  if (contexto.state === "suspended") contexto.resume()
  return true
}

function tono(frecuencia, inicio) {
  const oscilador = contexto.createOscillator()
  const volumen = contexto.createGain()
  oscilador.type = "sine"
  oscilador.frequency.value = frecuencia
  volumen.gain.setValueAtTime(0, inicio)
  volumen.gain.linearRampToValueAtTime(0.12, inicio + 0.005)
  volumen.gain.exponentialRampToValueAtTime(0.001, inicio + 0.16)
  oscilador.connect(volumen).connect(contexto.destination)
  oscilador.start(inicio)
  oscilador.stop(inicio + 0.18)
}

export function sonarPaso(final = false) {
  if (!contexto || contexto.state !== "running") return
  const ahora = contexto.currentTime
  if (final) {
    tono(660, ahora)
    tono(990, ahora + 0.14)
  } else {
    tono(880, ahora)
  }
}
