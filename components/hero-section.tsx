"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { content } from "@/lib/content"

export function HeroSection({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-almo-red)] px-4 py-20 text-center text-[var(--color-almo-cream)]">
      {/* bloques de color estilo cartel de cine */}
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 bg-[var(--color-almo-yellow)] md:h-64 md:w-64" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 bg-[var(--color-almo-blue)] md:h-64 md:w-64" />
      <div className="pointer-events-none absolute right-10 top-10 h-20 w-20 rounded-full bg-[var(--color-almo-pink)] md:h-28 md:w-28" />
      <div className="pointer-events-none absolute bottom-16 left-8 h-16 w-16 rounded-full bg-[var(--color-almo-green)] md:h-24 md:w-24" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <span className="rounded-full border-2 border-[var(--color-almo-cream)] px-5 py-1.5 font-display text-xs uppercase tracking-[0.3em]">
          Una historia en technicolor
        </span>

        <h1 className="text-balance font-display text-5xl uppercase leading-[0.95] drop-shadow-[4px_4px_0_var(--color-almo-ink)] sm:text-7xl md:text-8xl">
          Feliz
          <br />
          Cumpleaños
        </h1>

        <div className="rounded-2xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-yellow)] px-6 py-3 text-[var(--color-almo-ink)] shadow-[6px_6px_0_0_var(--color-almo-ink)]">
          <p className="font-display text-3xl uppercase tracking-wide md:text-5xl">
            {content.nombre}
          </p>
        </div>

        <p className="max-w-md text-pretty text-lg leading-relaxed opacity-95">
          Con todo el color, la pasión y el drama del cine de Pedro Almodóvar,
          te preparé una pequeña sorpresa.
        </p>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-2 flex items-center gap-2 rounded-full border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-pink)] px-8 py-4 font-display text-lg uppercase tracking-wide text-[var(--color-almo-cream)] shadow-[6px_6px_0_0_var(--color-almo-ink)]"
        >
          Empezar la película
          <ChevronDown className="size-5" />
        </motion.button>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
        className="absolute bottom-6 z-10"
      >
        <ChevronDown className="size-8" />
      </motion.div>
    </section>
  )
}
