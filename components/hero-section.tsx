"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { content } from "@/lib/content"

export function HeroSection({ onStart }: { onStart: () => void }) {
  const { hero } = content

  return (
    <section className="film-grain relative flex min-h-screen-safe flex-col justify-center overflow-hidden bg-[var(--color-almo-red)] px-safe pt-safe pb-safe text-[var(--color-almo-cream)]">
      <div className="pointer-events-none absolute -left-[18vmin] top-[8%] h-[48vmin] w-[48vmin] rounded-full bg-[var(--color-almo-pink)] opacity-75" />
      <div className="pointer-events-none absolute -bottom-[16vmin] -right-[12vmin] h-[55vmin] w-[55vmin] rounded-full bg-[var(--color-almo-blue)] opacity-90" />
      <div className="pointer-events-none absolute right-[7%] top-[9%] h-[12vmin] w-[12vmin] min-w-16 rounded-full bg-[var(--color-almo-yellow)]" />

      {/* Marco tipo cartel */}
      <div className="pointer-events-none absolute inset-3 rounded-[2px] border border-[var(--color-almo-cream)]/35 md:inset-6" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="letter-spacing-cine font-sans text-[9px] font-500 uppercase text-[var(--color-almo-yellow)] sm:text-xs md:col-span-2"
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
          className="font-display uppercase leading-[0.77] tracking-[-0.055em]"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 26 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="block text-[clamp(4.6rem,18vw,11rem)]"
          >
            {hero.tituloLinea1}
          </motion.span>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 26 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="block text-[clamp(2.65rem,11.8vw,6rem)] italic text-[var(--color-almo-yellow)] md:text-[clamp(5rem,15.8vw,10rem)]"
          >
            {hero.tituloLinea2}
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.8 }}
          className="flex max-w-sm flex-col items-start gap-5 border-l border-[var(--color-almo-cream)]/45 pl-5 md:mb-3"
        >
          <p className="font-sans text-xs font-600 uppercase tracking-[0.22em] text-[var(--color-almo-cream)]">
            {hero.dedicatoria}
          </p>
          <p className="text-pretty font-display text-xl italic leading-snug text-[var(--color-almo-cream)] sm:text-2xl">
            “{hero.subtitulo}”
          </p>
          <motion.button
            onClick={onStart}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-12 items-center bg-[var(--color-almo-cream)] px-6 py-3 font-sans text-xs font-600 uppercase tracking-[0.18em] text-[var(--color-almo-ink)] shadow-xl"
          >
            {hero.boton}
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-[var(--color-almo-cream)]/70"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  )
}
