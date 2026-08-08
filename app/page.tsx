"use client"

import { useRef, useState } from "react"
import { CouponSection } from "@/components/coupon-section"
import { DirectorScene } from "@/components/director-scene"
import { HeroSection } from "@/components/hero-section"
import { LetterScene } from "@/components/letter-scene"
import { MusicPlayer } from "@/components/music-player"

export default function Page() {
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftRevealed, setGiftRevealed] = useState(false)
  const [musicOn, setMusicOn] = useState(false)

  const directorRef = useRef<HTMLDivElement>(null)
  const letterRef = useRef<HTMLDivElement>(null)
  const couponRef = useRef<HTMLDivElement>(null)

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 120)
  }

  return (
    <main className="relative font-sans">
      <MusicPlayer active={musicOn} onToggle={() => setMusicOn((v) => !v)} />

      <HeroSection
        onStart={() => {
          setMusicOn(true) // arranca la banda sonora tras el gesto del usuario
          scrollTo(directorRef)
        }}
      />

      <div ref={directorRef}>
        <DirectorScene onOpenLetter={() => scrollTo(letterRef)} />
      </div>

      <div ref={letterRef}>
        <LetterScene
          open={letterOpen}
          onOpen={() => {
            setLetterOpen(true)
            setMusicOn(true) // tambien arranca al abrir la carta
          }}
          onRevealGift={() => {
            setGiftRevealed(true)
            scrollTo(couponRef)
          }}
        />
      </div>

      {giftRevealed && (
        <div ref={couponRef}>
          <CouponSection />
        </div>
      )}
    </main>
  )
}
