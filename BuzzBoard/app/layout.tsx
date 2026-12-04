import { Analytics } from '@vercel/analytics/next'
import { Anton, Bebas_Neue, Bungee, Cinzel, Geist_Mono, Inter, Monoton, Orbitron, Oswald, Outfit, Pacifico, Permanent_Marker, Press_Start_2P, Righteous, Space_Grotesk, Syne } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', preload: false })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', preload: false })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', preload: false })
const bebasNeue = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas-neue', preload: false })
const pressStart2P = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-press-start-2p', preload: false })
const syne = Syne({ subsets: ['latin'], variable: '--font-syne', preload: false })
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', preload: false })
const righteous = Righteous({ weight: '400', subsets: ['latin'], variable: '--font-righteous', preload: false })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', preload: false })
const monoton = Monoton({ weight: '400', subsets: ['latin'], variable: '--font-monoton', preload: false })
const pacifico = Pacifico({ weight: '400', subsets: ['latin'], variable: '--font-pacifico', preload: false })
const permanentMarker = Permanent_Marker({ weight: '400', subsets: ['latin'], variable: '--font-permanent-marker', preload: false })
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel', preload: false })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald', preload: false })
const bungee = Bungee({ weight: '400', subsets: ['latin'], variable: '--font-bungee', preload: false })

export const metadata: Metadata = {
  title: 'BuzzBoard TV — Put Your Message on the Big Screen',
  description: 'Build a neon shoutout, send it to the big screen, and save your moment to your camera roll.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#070B19',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fontClasses = [geistMono, inter, spaceGrotesk, outfit, bebasNeue, pressStart2P, syne, anton, righteous, orbitron, monoton, pacifico, permanentMarker, cinzel, oswald, bungee].map((font) => font.variable).join(' ')
  return (
    <html lang="en" className="bg-background">
      <body className={`${fontClasses} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
