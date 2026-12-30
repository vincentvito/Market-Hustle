import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Providers } from '@/components/Providers'
import { Toaster } from 'sonner'
import '@fontsource/jersey-10/latin.css'
import './globals.css'
import './arcade.css'
import './milestones.css'
import './menu.css'
import './play-panels.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Market Hustle',
  description: 'Buy low. Sell high. Don\'t go broke.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Market Hustle',
  },
}

export const viewport: Viewport = {
  themeColor: '#030d21',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body style={{
        margin: 0,
        padding: 0,
        backgroundColor: '#0d1117',
        color: '#a0b3c6',
        minHeight: '100dvh',
      }}>
        <Providers>
          {/* Desktop: centered phone container. Mobile: full width */}
          <div className="desktop-wrapper">
            <div className="phone-container">
              {children}
              <Toaster
                position="top-center"
                mobileOffset={{ left: 0, right: 0, top: 12 }}
                toastOptions={{
                  style: {
                    background: '#1a2634',
                    border: '1px solid #2a3a4a',
                    color: '#a0b3c6',
                    fontFamily: 'var(--font-jetbrains-mono), monospace',
                  },
                }}
              />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
