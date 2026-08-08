import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Jost } from 'next/font/google'
import './globals.css'

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
})

export const metadata: Metadata = {
  title: 'Una pelicula hecha con amor',
  description:
    'Feliz cumpleanos a la mejor mujer. Una experiencia cinematografica inspirada en el universo de Pedro Almodovar.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#8a1420',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${jost.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased bg-[var(--color-almo-ink)] text-[var(--color-almo-cream)]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
