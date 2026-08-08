"use client"

import { useRef, useState } from "react"
import { CouponSection } from "@/components/coupon-section"
import { DirectorLetter } from "@/components/director-letter"
import { HeroSection } from "@/components/hero-section"
import { MusicPlayer } from "@/components/music-player"

export default function Page() {
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftRevealed, setGiftRevealed] = useState(false)

  const letterRef = useRef<HTMLDivElement>(null)
  const couponRef = useRef<HTMLDivElement>(null)

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  return (
    <main className="font-sans">
      <MusicPlayer />

      <HeroSection onStart={() => scrollTo(letterRef)} />

      <div ref={letterRef}>
        <DirectorLetter
          open={letterOpen}
          onOpen={() => setLetterOpen(true)}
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
