"use client"

import { motion } from "framer-motion"
import { Gift, Sparkles, Store } from "lucide-react"
import { content } from "@/lib/content"

const swatch = [
  "var(--color-almo-red)",
  "var(--color-almo-pink)",
  "var(--color-almo-blue)",
  "var(--color-almo-green)",
  "var(--color-almo-yellow)",
]

export function CouponSection() {
  const { cupon, tiendas } = content

  return (
    <section className="relative overflow-hidden bg-[var(--color-almo-pink)] px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        {/* El cupón */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className="relative w-full max-w-xl rounded-3xl border-4 border-dashed border-[var(--color-almo-ink)] bg-[var(--color-almo-cream)] p-8 text-center text-[var(--color-almo-ink)] shadow-[10px_10px_0_0_var(--color-almo-ink)]"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-almo-ink)] bg-[var(--color-almo-yellow)] px-4 py-1 font-display text-xs uppercase tracking-widest">
            <Gift className="size-4" /> Cupón de regalo
          </span>
          <h2 className="text-balance font-display text-3xl leading-tight text-[var(--color-almo-red)] md:text-4xl">
            {cupon.titulo}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed opacity-90">
            {cupon.subtitulo}
          </p>

          <div className="my-6 flex items-center justify-center">
            <div className="rounded-2xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-blue)] px-6 py-3 font-display text-2xl uppercase tracking-[0.25em] text-[var(--color-almo-cream)]">
              {cupon.codigo}
            </div>
          </div>

          <p className="flex items-center justify-center gap-2 text-sm font-medium">
            <Sparkles className="size-4 text-[var(--color-almo-pink)]" />
            {cupon.nota}
          </p>
        </motion.div>

        {/* Tiendas */}
        <div className="w-full">
          <h3 className="mb-6 flex items-center justify-center gap-2 text-center font-display text-2xl uppercase tracking-wide text-[var(--color-almo-cream)]">
            <Store className="size-6" /> Válido en estas tiendas
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {tiendas.map((tienda, i) => (
              <motion.div
                key={tienda}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 8) * 0.05 }}
                whileHover={{ y: -4 }}
                className="flex items-center justify-center rounded-2xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-cream)] px-3 py-5 text-center shadow-[5px_5px_0_0_var(--color-almo-ink)]"
              >
                <span className="flex flex-col items-center gap-2 font-display text-sm uppercase leading-tight tracking-wide text-[var(--color-almo-ink)]">
                  <span
                    className="size-3 rounded-full border-2 border-[var(--color-almo-ink)]"
                    style={{ backgroundColor: swatch[i % swatch.length] }}
                    aria-hidden="true"
                  />
                  {tienda}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm font-medium text-[var(--color-almo-cream)] opacity-90">
          Y en cualquier otra perfumería que prefieras. Tú eliges. ✨
        </p>
      </div>
    </section>
  )
}
