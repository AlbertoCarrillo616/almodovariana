"use client"

import { useRef, useState } from "react"
import { CouponSection } from "@/components/coupon-section"
import { DirectorScene } from "@/components/director-scene"
import { HeroSection } from "@/components/hero-section"
import { LetterScene } from "@/components/letter-scene"
import { MusicPlayer, type MusicPlayerHandle } from "@/components/music-player"

export default function Page() {
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftRevealed, setGiftRevealed] = useState(false)
  const musicRef = useRef<MusicPlayerHandle>(null)
  const directorRef = useRef<HTMLDivElement>(null)
  const letterRef = useRef<HTMLDivElement>(null)
  const couponRef = useRef<HTMLDivElement>(null)

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    setTimeout(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ref.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" })
    }, 120)
  }

  return (
    <main className="relative font-sans">
      <MusicPlayer ref={musicRef} />

      <HeroSection
        onStart={() => {
          void musicRef.current?.playFromGesture()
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
