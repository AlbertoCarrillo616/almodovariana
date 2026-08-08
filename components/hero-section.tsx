"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { content } from "@/lib/content"

export function HeroSection({ onStart }: { onStart: () => void }) {
  const { hero } = content

  return (
    <section className="film-grain relative flex min-h-screen-safe flex-col items-center justify-center overflow-hidden bg-[var(--color-almo-red)] px-safe pt-safe pb-safe text-[var(--color-almo-cream)]">
      {/* Campos de color cinematograficos, suaves (no comic) */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-[42vmin] w-[42vmin] rounded-full bg-[var(--color-almo-pink)] opacity-70 blur-[2px]" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-[46vmin] w-[46vmin] rounded-full bg-[var(--color-almo-blue)] opacity-70 blur-[2px]" />
      <div className="pointer-events-none absolute right-[12%] top-[14%] h-[14vmin] w-[14vmin] rounded-full bg-[var(--color-almo-yellow)] opacity-80" />

      {/* Marco tipo cartel */}
      <div className="pointer-events-none absolute inset-3 rounded-[2px] border border-[var(--color-almo-cream)]/35 md:inset-6" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="letter-spacing-cine font-sans text-[10px] font-500 uppercase text-[var(--color-almo-yellow)] sm:text-xs"
        >
          {hero.etiqueta}
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
          }}
          className="font-display leading-[0.92]"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 26 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="block text-balance text-4xl uppercase tracking-tight sm:text-6xl md:text-7xl"
          >
            {hero.tituloLinea1}
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 26 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-1 block text-balance text-5xl italic text-[var(--color-almo-yellow)] sm:text-7xl md:text-8xl"
          >
            {hero.tituloLinea2}
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="max-w-md text-pretty font-sans text-base font-300 leading-relaxed text-[var(--color-almo-cream)]/90 sm:text-lg"
        >
          {hero.subtitulo}
        </motion.p>

        <motion.button
          onClick={onStart}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--color-almo-cream)] px-8 py-3.5 font-sans text-sm font-600 uppercase tracking-[0.18em] text-[var(--color-almo-ink)] shadow-lg transition"
        >
          {hero.boton}
        </motion.button>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        className="absolute bottom-6 z-10 text-[var(--color-almo-cream)]/70"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  )
}
