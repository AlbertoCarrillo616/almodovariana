"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { content } from "@/lib/content"

export function DirectorScene({ onOpenLetter }: { onOpenLetter: () => void }) {
  const { director } = content

  return (
    <section className="film-grain relative overflow-hidden bg-[var(--color-almo-ink)] px-safe py-20 text-[var(--color-almo-cream)] md:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        {/* Retrato del director */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative overflow-hidden rounded-[2px] shadow-2xl ring-1 ring-[var(--color-almo-cream)]/15">
            <Image
              src="/images/director.png"
              alt="Retrato ilustrado de un director de cine invitando a abrir una carta"
              width={640}
              height={640}
              className="h-auto w-full object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-almo-ink)]/50 to-transparent" />
          </div>
          <span className="mt-3 block letter-spacing-cine text-center font-sans text-[10px] uppercase text-[var(--color-almo-yellow)]">
            {director.caption}
          </span>
        </motion.div>

        {/* Cita del director */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="text-center md:text-left"
        >
          <span className="letter-spacing-cine font-sans text-[10px] uppercase text-[var(--color-almo-cream)]/60">
            {director.acto}
          </span>
          <blockquote className="mt-4 text-balance font-display text-3xl italic leading-tight text-[var(--color-almo-cream)] sm:text-4xl md:text-5xl">
            {"\u201C"}
            {director.invitacion}
            {"\u201D"}
          </blockquote>

          <motion.button
            onClick={onOpenLetter}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-almo-red)] px-8 py-3.5 font-sans text-sm font-600 uppercase tracking-[0.18em] text-[var(--color-almo-cream)] shadow-lg transition"
          >
            {director.boton}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
