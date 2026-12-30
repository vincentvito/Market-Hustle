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

const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem('market-hustle-user');if(!raw)return;var s=JSON.parse(raw);if(s&&s.layoutVersion!==undefined){var t=s.selectedTheme;if(t==='modern3'||t==='modern3list'||t==='bloomberg'){document.documentElement.dataset.theme=t==='modern3list'?'modern3':t;}}}catch(e){}})();`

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
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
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
