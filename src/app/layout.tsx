import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { Providers } from '@/components/Providers'
import { TopLayerHost } from '@/components/ui/TopLayerHost'
import { Toaster } from 'sonner'
import './globals.css'
import './arcade.css'
import './milestones.css'
import './menu.css'
import './play-panels.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  preload: false,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  preload: false,
})

const jersey10 = localFont({
  src: '../../node_modules/@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-jersey-10',
})

export const metadata: Metadata = {
  title: 'Market Hustle',
  description: 'Buy low. Sell high. Don\'t go broke.',
  applicationName: 'Market Hustle',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Market Hustle',
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
  },
}

export const viewport: Viewport = {
  themeColor: '#030d21',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-theme="arcade"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${jersey10.variable}`}
    >
      <head>
        <link rel="preload" as="image" href="/arcade/garage.webp" type="image/webp" />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        backgroundColor: '#030d21',
        color: '#d3e2f6',
        minHeight: '100dvh',
      }}>
        <Providers>
          {/* Desktop: centered phone container. Mobile: full width */}
          <div className="desktop-wrapper">
            <div className="phone-container">
              {children}
              <TopLayerHost>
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
              </TopLayerHost>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
