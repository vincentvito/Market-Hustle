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
    statusBarStyle: 'default',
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
  colorScheme: 'dark',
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
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches)document.documentElement.dataset.standalone='true'}catch(e){}`,
          }}
        />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        backgroundColor: '#030d21',
        color: '#d3e2f6',
        minHeight: 'var(--app-height, 100dvh)',
      }}>
        <div className="ios-edge-bar" aria-hidden="true" />
        <Providers>
          {/* Desktop: centered phone container. Mobile: full width */}
          <div className="desktop-wrapper">
            <div className="phone-container">
              {children}
            </div>
          </div>
          <TopLayerHost>
            <Toaster
              position="top-center"
              offset={{
                top: 'max(16px, calc(var(--safe-top, 0px) + 8px))',
                right: 'max(16px, calc(var(--safe-right, 0px) + 12px))',
                bottom: 'max(16px, calc(var(--safe-bottom, 0px) + 8px))',
                left: 'max(16px, calc(var(--safe-left, 0px) + 12px))',
              }}
              mobileOffset={{
                top: 'max(12px, calc(var(--safe-top, 0px) + 6px))',
                right: 'max(12px, calc(var(--safe-left, 0px) + 8px), calc(var(--safe-right, 0px) + 8px))',
                bottom: 'max(12px, calc(var(--safe-bottom, 0px) + 8px))',
                left: 'max(12px, calc(var(--safe-left, 0px) + 8px), calc(var(--safe-right, 0px) + 8px))',
              }}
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
        </Providers>
      </body>
    </html>
  )
}
