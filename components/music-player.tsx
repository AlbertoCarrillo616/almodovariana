"use client"

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react"
import { motion } from "framer-motion"
import { content } from "@/lib/content"

export type MusicPlayerHandle = {
  playFromGesture: () => Promise<void>
}

export const MusicPlayer = forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const { titulo, artista, archivo, volumen, reproduccionAutomatica } = content.cancion
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [needsManualStart, setNeedsManualStart] = useState(false)

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      audio.volume = volumen
      await audio.play()
      setNeedsManualStart(false)
    } catch {
      setPlaying(false)
      setNeedsManualStart(true)
    }
  }, [volumen])

  useImperativeHandle(ref, () => ({ playFromGesture: play }), [play])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlay = () => setPlaying(true)
    const handlePause = () => setPlaying(false)
    audio.addEventListener("play", handlePlay)
    audio.addEventListener("pause", handlePause)

    if (reproduccionAutomatica) void play()

    return () => {
      audio.removeEventListener("play", handlePlay)
      audio.removeEventListener("pause", handlePause)
    }
  }, [play, reproduccionAutomatica])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) void play()
    else audio.pause()
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={archivo}
        preload="auto"
        autoPlay={reproduccionAutomatica}
        loop
        playsInline
        aria-label={`${titulo}, ${artista}`}
      />

      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex justify-end px-safe pb-safe">
        <motion.button
          type="button"
          onClick={toggle}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.55 }}
          whileTap={{ scale: 0.97 }}
          aria-pressed={playing}
          aria-label={playing ? "Apagar la banda sonora" : "Encender la banda sonora"}
          className="pointer-events-auto mb-2 flex min-h-11 items-center gap-2 border-b border-[var(--color-almo-cream)]/45 bg-[var(--color-almo-ink)]/80 px-3 py-2 font-sans text-[10px] font-600 uppercase tracking-[0.2em] text-[var(--color-almo-cream)] shadow-lg backdrop-blur-md"
        >
          <span aria-hidden="true" className="text-[var(--color-almo-yellow)]">
            {playing ? "♫" : "♪"}
          </span>
          Sonido: {playing ? "on" : "off"}
        </motion.button>
      </div>

      {needsManualStart && (
        <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-5 text-center">
          <p className="max-w-xs bg-[var(--color-almo-cream)] px-4 py-2 font-sans text-xs text-[var(--color-almo-ink)] shadow-xl">
            El navegador pausó la música. Toca “Sonido: off” para iniciarla.
          </p>
        </div>
      )}
    </>
  )
})
