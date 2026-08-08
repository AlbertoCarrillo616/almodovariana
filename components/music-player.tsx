"use client"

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

  return (
    <>
      {/* Reproductor invisible: solo se monta tras el gesto del usuario
          (al pulsar "Entrar a la pelicula" o abrir la carta), asi cumple
          las politicas de autoplay de iPhone / Safari. */}
      {active && (
        <div className="sr-only" aria-hidden="true">
          <iframe
            title={`${titulo} - ${artista}`}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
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
                  animate={
                    active
                      ? { height: [4, 12, 6, 14, 4] }
                      : { height: 4 }
                  }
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
                {titulo}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    </>
  )
}
