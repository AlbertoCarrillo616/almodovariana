"use client"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Pause, Play } from "lucide-react"
import { content } from "@/lib/content"

export function MusicPlayer({
  active,
  onToggle,
}: {
  active: boolean
  onToggle: () => void
}) {
  const { titulo, artista, youtubeId } = content.cancion
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const startedRef = useRef(false)

  // Envia comandos al reproductor de YouTube via postMessage (IFrame API).
  const command = (func: "playVideo" | "pauseVideo") => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*",
    )
  }

  // Play / pausa reales sobre el mismo iframe (sin recargar la cancion).
  useEffect(() => {
    if (active) startedRef.current = true
    if (!startedRef.current) return
    // Pequeño margen para que el iframe termine de cargar la primera vez.
    const t = setTimeout(() => command(active ? "playVideo" : "pauseVideo"), 250)
    return () => clearTimeout(t)
  }, [active])

  return (
    <>
      {/* Reproductor de YouTube: se monta al primer gesto del usuario
          (pulsar "Entrar a la pelicula" o abrir la carta). Se mantiene con
          tamaño real pero fuera de vista para que el navegador permita el
          autoplay con sonido (los iframes de tamaño 0 son bloqueados). */}
      {(active || startedRef.current) && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: 1,
            height: 1,
            overflow: "hidden",
            opacity: 0,
            pointerEvents: "none",
          }}
        >
          <iframe
            ref={iframeRef}
            title={`${titulo} - ${artista}`}
            width={320}
            height={180}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&loop=1&playlist=${youtubeId}&rel=0&playsinline=1&controls=0`}
            allow="autoplay; encrypted-media"
          />
        </div>
      )}

      {/* Control sutil, integrado en la esquina */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex justify-center px-safe pb-safe">
        <motion.button
          onClick={onToggle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          aria-label={active ? "Pausar la banda sonora" : "Reproducir la banda sonora"}
          className="pointer-events-auto mb-3 flex items-center gap-3 rounded-full border border-[var(--color-almo-cream)]/20 bg-[var(--color-almo-ink)]/70 px-4 py-2.5 text-[var(--color-almo-cream)] shadow-lg backdrop-blur-md"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-almo-red)]">
            {active ? (
              <Pause className="size-3.5 fill-current" />
            ) : (
              <Play className="size-3.5 translate-x-px fill-current" />
            )}
          </span>

          {/* Barras animadas + titulo */}
          <span className="flex items-center gap-2">
            <span className="flex items-end gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-0.5 rounded-full bg-[var(--color-almo-yellow)]"
                  animate={active ? { height: [4, 12, 6, 14, 4] } : { height: 4 }}
                  transition={
                    active
                      ? {
                          duration: 0.9,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: i * 0.12,
                        }
                      : { duration: 0.2 }
                  }
                />
              ))}
            </span>
            <AnimatePresence>
              <motion.span className="max-w-[38vw] truncate font-sans text-xs tracking-wide">
                {active ? titulo : "Poner música"}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    </>
  )
}
