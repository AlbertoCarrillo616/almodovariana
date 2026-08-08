"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { content } from "@/lib/content"

export function LetterScene({
  open,
  onOpen,
  onRevealGift,
}: {
  open: boolean
  onOpen: () => void
  onRevealGift: () => void
}) {
  const { carta } = content
  const [revealed, setRevealed] = useState(false)

  // Secuencia: al abrir el sobre, espera a que la solapa se levante y luego
  // muestra la carta completa.
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => setRevealed(true), 900)
      return () => clearTimeout(t)
    }
  }, [open])

  return (
    <section className="film-grain relative min-h-screen-safe overflow-hidden bg-[var(--color-almo-blue)] px-safe py-20 text-[var(--color-almo-cream)] md:py-28">
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: open ? 0.48 : 0 }}
        className="pointer-events-none absolute inset-0 bg-[var(--color-almo-ink)]"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-8">
        <span className="letter-spacing-cine font-sans text-[10px] uppercase text-[var(--color-almo-cream)]/70">
          {carta.acto}
        </span>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="envelope"
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.5 } }}
              className="flex flex-col items-center gap-6"
            >
              {/* SOBRE */}
              <motion.button
                type="button"
                onClick={() => !open && onOpen()}
                disabled={open}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={!open ? { y: -6 } : undefined}
                aria-label="Abrir el sobre"
                className="group relative h-52 w-80 max-w-[86vw] cursor-pointer [perspective:1200px] disabled:cursor-default"
                style={{ aspectRatio: "16 / 10" }}
              >
                {/* Cuerpo del sobre */}
                <div className="absolute inset-0 overflow-hidden rounded-md bg-[var(--color-almo-cream)] shadow-2xl">
                  {/* Pliegues laterales */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, transparent 49.5%, oklch(0.9 0.03 82) 50%), linear-gradient(-135deg, transparent 49.5%, oklch(0.9 0.03 82) 50%)",
                    }}
                  />
                </div>

                {/* Carta que sube desde dentro */}
                <motion.div
                  initial={false}
                  animate={
                    open
                      ? { y: -46, opacity: 1 }
                      : { y: 24, opacity: 0 }
                  }
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                  className="absolute inset-x-6 top-6 bottom-2 rounded-sm bg-[var(--color-almo-paper)] shadow-md"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center">
                    <span className="font-display text-lg italic text-[var(--color-almo-red)]">
                      {carta.saludo}
                    </span>
                  </div>
                </motion.div>

                {/* Solapa superior que se levanta */}
                <motion.div
                  initial={false}
                  animate={open ? { rotateX: 178 } : { rotateX: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-x-0 top-0 z-20 h-[55%] origin-top"
                  style={{
                    transformStyle: "preserve-3d",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background: "oklch(0.9 0.035 82)",
                    backfaceVisibility: "hidden",
                  }}
                />

                {/* Sello central */}
                {!open && (
                  <div className="absolute left-1/2 top-[42%] z-30 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--color-almo-red)] font-display text-sm italic text-[var(--color-almo-cream)] shadow-lg">
                    ♥
                  </div>
                )}

                {/* Frente inferior del sobre (tapa la carta abajo) */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 h-[62%] rounded-b-md bg-[var(--color-almo-cream)]"
                  style={{ clipPath: "polygon(0 38%, 50% 0, 100% 38%, 100% 100%, 0 100%)" }}
                />
                {!open && (
                  <span className="absolute inset-x-8 bottom-5 z-20 text-center font-sans text-[9px] font-600 uppercase tracking-[0.22em] text-[var(--color-almo-ink)]/65">
                    {carta.sobre}
                  </span>
                )}
              </motion.button>

              {!open && (
                <div className="flex flex-col items-center gap-1 text-center">
                  <p className="font-display text-xl italic text-[var(--color-almo-cream)]">
                    {carta.sobre}
                  </p>
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-almo-cream)]/70">
                    Toca el sobre para abrirlo
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="paper-texture relative w-full bg-[var(--color-almo-cream)] p-7 text-[var(--color-almo-ink)] shadow-2xl md:p-11"
            >
              <div className="mb-6 flex items-center justify-center gap-3 font-sans text-[10px] uppercase tracking-[0.25em] text-[var(--color-almo-red)]">
                <span className="h-px w-8 bg-[var(--color-almo-red)]/50" />
                {carta.sobre}
                <span className="h-px w-8 bg-[var(--color-almo-red)]/50" />
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="text-center font-display text-4xl italic text-[var(--color-almo-red)] md:text-5xl"
              >
                {carta.saludo}
              </motion.h2>

              <div className="mx-auto mt-7 max-w-prose space-y-5 text-pretty font-sans text-[15px] font-300 leading-relaxed md:text-base">
                {carta.parrafos.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.18, duration: 0.7 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="mt-8 text-center font-display text-2xl italic text-[var(--color-almo-blue)]"
              >
                {carta.despedida}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                className="mt-8 text-center font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-almo-ink)]/60"
              >
                {carta.posdata}
              </motion.p>

              <motion.button
                onClick={onRevealGift}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.7 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="mx-auto mt-7 flex items-center justify-center rounded-full bg-[var(--color-almo-red)] px-8 py-3.5 font-sans text-sm font-600 uppercase tracking-[0.18em] text-[var(--color-almo-cream)] shadow-lg transition"
              >
                {carta.boton}
              </motion.button>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
