"use client"

import { useState } from "react"
import { Music, Pause, Play, X } from "lucide-react"
import { content } from "@/lib/content"

export function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)

  const { titulo, artista, youtubeId } = content.cancion

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {/* Panel del reproductor */}
      {open && (
        <div className="w-72 overflow-hidden rounded-3xl border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-yellow)] text-[var(--color-almo-ink)] shadow-[8px_8px_0_0_var(--color-almo-ink)]">
          <div className="flex items-center justify-between gap-2 px-4 pt-3">
            <span className="font-display text-xs uppercase tracking-widest">
              Banda sonora
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Cerrar reproductor"
              className="rounded-full p-1 transition hover:bg-[var(--color-almo-ink)]/10"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="px-4 pb-2">
            <p className="font-display text-lg leading-tight">{titulo}</p>
            <p className="text-xs opacity-80">{artista}</p>
          </div>

          {/* Iframe de YouTube: se carga con autoplay al presionar Play */}
          <div className="aspect-video w-full bg-[var(--color-almo-ink)]">
            {playing ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={`${titulo} - ${artista}`}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="flex h-full w-full items-center justify-center gap-2 bg-[var(--color-almo-pink)] text-[var(--color-almo-cream)] transition hover:brightness-105"
              >
                <Play className="size-6 fill-current" />
                <span className="font-display text-sm uppercase tracking-wide">
                  Reproducir
                </span>
              </button>
            )}
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-2 text-center text-[11px] underline underline-offset-2 opacity-80"
          >
            ¿No suena? Ábrela en YouTube
          </a>
        </div>
      )}

      {/* Botón flotante */}
      <button
        onClick={() => {
          setOpen((o) => !o)
          if (!open) setPlaying(true)
          else setPlaying(false)
        }}
        aria-label="Reproducir música de cumpleaños"
        className="flex size-16 items-center justify-center rounded-full border-4 border-[var(--color-almo-ink)] bg-[var(--color-almo-red)] text-[var(--color-almo-cream)] shadow-[6px_6px_0_0_var(--color-almo-ink)] transition hover:-translate-y-0.5 active:translate-y-0"
      >
        {open && playing ? (
          <Pause className="size-7 fill-current" />
        ) : (
          <Music className="size-7" />
        )}
      </button>
    </div>
  )
}
