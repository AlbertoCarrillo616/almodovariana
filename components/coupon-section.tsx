"use client"

import { motion } from "framer-motion"
import { content } from "@/lib/content"

function MarqueeRow({
  items,
  reverse,
  duration,
  accent,
}: {
  items: string[]
  reverse?: boolean
  duration: string
  accent: string
}) {
  // Se duplica la lista para un loop continuo sin cortes.
  const doubled = [...items, ...items]
  return (
    <div className="marquee-mask overflow-hidden py-1">
      <div
        className={reverse ? "marquee-track-reverse" : "marquee-track"}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {doubled.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="mx-2 flex items-center gap-3 whitespace-nowrap rounded-full border border-[var(--color-almo-cream)]/20 bg-[var(--color-almo-ink)]/20 px-6 py-3"
          >
            <span
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            />
            <span className="font-sans text-sm font-400 tracking-wide text-[var(--color-almo-cream)] md:text-base">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CouponSection() {
  const { cupon, tiendas } = content

  // Reparte las tiendas en tres marquesinas.
  const third = Math.ceil(tiendas.length / 3)
  const row1 = tiendas.slice(0, third)
  const row2 = tiendas.slice(third, third * 2)
  const row3 = tiendas.slice(third * 2)

  return (
    <section className="film-grain relative overflow-hidden bg-[var(--color-almo-ink)] px-safe py-20 text-[var(--color-almo-cream)] md:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-14">
        <span className="letter-spacing-cine font-sans text-[10px] uppercase text-[var(--color-almo-yellow)]">
          {cupon.acto}
        </span>

        {/* VALE / TICKET DE REGALO */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl"
        >
          <div className="relative overflow-hidden rounded-lg bg-[var(--color-almo-cream)] text-[var(--color-almo-ink)] shadow-2xl">
            {/* Franja superior de color */}
            <div className="flex items-center justify-between bg-[var(--color-almo-red)] px-6 py-3 text-[var(--color-almo-cream)]">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em]">
                Vale de regalo
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em]">
                Edicion unica
              </span>
            </div>

            {/* Perforacion / muescas laterales */}
            <div className="absolute left-[-10px] top-1/2 size-5 -translate-y-1/2 rounded-full bg-[var(--color-almo-ink)]" />
            <div className="absolute right-[-10px] top-1/2 size-5 -translate-y-1/2 rounded-full bg-[var(--color-almo-ink)]" />

            <div className="px-7 py-9 text-center md:px-12">
              <h2 className="text-balance font-display text-4xl italic text-[var(--color-almo-red)] md:text-5xl">
                {cupon.titulo}
              </h2>
              <p className="mt-3 font-display text-xl text-[var(--color-almo-blue)]">
                {cupon.lineaA} {cupon.lineaB}
              </p>

              <p className="mx-auto mt-5 max-w-md text-pretty font-sans text-sm font-300 leading-relaxed text-[var(--color-almo-ink)]/80">
                {cupon.descripcion}
              </p>

              {/* Codigo troquelado */}
              <div className="mt-7 border-y border-dashed border-[var(--color-almo-ink)]/30 py-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--color-almo-ink)]/50">
                  Codigo
                </p>
                <p className="mt-1 font-display text-3xl tracking-[0.15em] text-[var(--color-almo-ink)]">
                  {cupon.codigo}
                </p>
              </div>

              <p className="mt-5 font-display text-lg italic text-[var(--color-almo-pink)]">
                {cupon.nota}
              </p>
            </div>
          </div>
        </motion.div>

        {/* MARQUESINAS DE TIENDAS */}
        <div className="w-full">
          <h3 className="mb-6 text-center font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-almo-cream)]/70">
            Canjeable en
          </h3>
          <div className="flex flex-col gap-3">
            <MarqueeRow items={row1} duration="46s" accent="var(--color-almo-red)" />
            <MarqueeRow items={row2} duration="54s" reverse accent="var(--color-almo-yellow)" />
            <MarqueeRow items={row3} duration="50s" accent="var(--color-almo-pink)" />
          </div>
        </div>

        <p className="max-w-md text-balance text-center font-sans text-sm font-300 leading-relaxed text-[var(--color-almo-cream)]/70">
          {cupon.cierre}
        </p>
      </div>
    </section>
  )
}
