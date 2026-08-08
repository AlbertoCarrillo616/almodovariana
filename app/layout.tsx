import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo-black',
})

export const metadata: Metadata = {
  title: '¡Feliz Cumpleaños, Laura Arias!',
  description:
    'Una sorpresa de cumpleaños con toda la pasión y el color del cine de Pedro Almodóvar.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#d81e2e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${poppins.variable} ${archivoBlack.variable}`}>
      <body className="font-sans antialiased bg-[var(--color-almo-red)]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
