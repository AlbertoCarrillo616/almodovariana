"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Mail, Sparkles } from "lucide-react"
import Image from "next/image"
import { content } from "@/lib/content"

export function DirectorLetter({
  open,
  onOpen,
  onRevealGift,
}: {
  open: boolean
  onOpen: () => void
  onRevealGift: () => void
}) {
  const { carta } = content

  return (
    <section className="relative overflow-hidden bg-[var(--color-almo-blue)] px-4 py-16 md:py-24">
      {/* franjas decorativas estilo cartel */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-[var(--color-almo-yellow)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-[var(--color-almo-pink)]" />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
        {/* Pedro Almodóvar + globo de diálogo */}
        <div className="flex w-full flex-col items-center gap-6 md:flex-row md:items-end md:justify-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative shrink-0"
          >
            <div className="overflow-hidden rounded-full border-[6px] border-[var(--color-almo-ink)] bg-[var(--color-almo-yellow)] shadow-[8px_8px_0_0_var(--color-almo-ink)]">
              <Image
                src="/images/director.png"
                alt="Ilustración de un director de cine estilo Pedro Almodóvar señalando e invitando"
                width={260}
                height={260}
                className="size-52 object-cover md:size-64"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative max-w-sm rounded-3xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-cream)] p-5 text-[var(--color-almo-ink)] shadow-[8px_8px_0_0_var(--color-almo-ink)]"
          >
            <span className="mb-1 flex items-center gap-1 font-display text-xs uppercase tracking-widest text-[var(--color-almo-red)]">
              <Sparkles className="size-4" /> Pedro Almodóvar
            </span>
            <p className="text-pretty text-lg leading-relaxed">
              {content.invitacion}
            </p>
            {/* piquito del globo */}
            <div className="absolute -left-3 bottom-8 hidden size-6 rotate-45 border-b-4 border-l-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-cream)] md:block" />
          </motion.div>
        </div>

        {/* La carta */}
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.button
                key="closed"
                onClick={onOpen}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6, rotate: -1 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-red)] px-8 py-12 text-[var(--color-almo-cream)] shadow-[10px_10px_0_0_var(--color-almo-ink)]"
              >
                <motion.div
                  animate={{ rotate: [0, -8, 8, -8, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, repeatDelay: 1.5, duration: 0.8 }}
                >
                  <Mail className="size-16" />
                </motion.div>
                <span className="font-display text-2xl uppercase tracking-wide">
                  {content.botonCarta}
                </span>
                <span className="text-sm opacity-80">Toca aquí para abrirla ✨</span>
              </motion.button>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, rotateX: -90, y: 40 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                style={{ transformPerspective: 1000 }}
                className="relative rounded-3xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-cream)] p-7 text-[var(--color-almo-ink)] shadow-[10px_10px_0_0_var(--color-almo-ink)] md:p-10"
              >
                <div className="mb-5 flex items-center justify-center gap-2 font-display text-xs uppercase tracking-[0.2em] text-[var(--color-almo-pink)]">
                  <span className="h-0.5 w-8 bg-[var(--color-almo-pink)]" />
                  Para ti, mamá
                  <span className="h-0.5 w-8 bg-[var(--color-almo-pink)]" />
                </div>

                <p className="mb-4 font-display text-2xl text-[var(--color-almo-red)]">
                  {carta.saludo}
                </p>

                <div className="space-y-4 text-pretty text-lg leading-relaxed">
                  {carta.parrafos.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <p className="mt-6 font-display text-xl text-[var(--color-almo-blue)]">
                  {carta.despedida}
                </p>
                <p className="mt-2 text-base italic opacity-80">{carta.firma}</p>

                <motion.button
                  onClick={onRevealGift}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-8 w-full rounded-full border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-pink)] px-6 py-4 font-display text-lg uppercase tracking-wide text-[var(--color-almo-cream)] shadow-[6px_6px_0_0_var(--color-almo-ink)] transition"
                >
                  {content.botonRegalo}
                </motion.button>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
