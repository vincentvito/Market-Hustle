'use client'

import { useEffect, useRef, useState } from 'react'

export const A2HS_HIDE_KEY = 'mh-a2hs-hide'
export const A2HS_INSTALLED_KEY = 'mh-a2hs-installed'
export const A2HS_SESSION_KEY = 'mh-a2hs-dismissed'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

type MobilePlatform = 'ios' | 'android' | null

function readStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value)
  } catch {
    // Storage may be unavailable or full.
  }
}

function removeStorage(storage: Storage, key: string): void {
  try {
    storage.removeItem(key)
  } catch {
    // Storage may be unavailable.
  }
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  const matchesMedia =
    typeof window.matchMedia === 'function' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches)
  return (
    matchesMedia ||
    nav.standalone === true ||
    document.referrer.startsWith('android-app://')
  )
}

function detectMobilePlatform(): MobilePlatform {
  if (typeof window === 'undefined') return null
  const ua = window.navigator.userAgent || ''
  const win = window as Window & { MSStream?: unknown }
  const isIOS =
    (/iPad|iPhone|iPod/i.test(ua) && !win.MSStream) ||
    ((/Macintosh/i.test(ua) || window.navigator.platform === 'MacIntel') &&
      window.navigator.maxTouchPoints > 1)
  if (isIOS) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return null
}

function IosShareIcon() {
  return (
    <svg
      className="a2hs-inline-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="M8 7l4-4 4 4" />
      <path d="M5 12v8h14v-8" />
    </svg>
  )
}

function AndroidMenuIcon() {
  return (
    <svg
      className="a2hs-inline-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="10" y="3" width="4" height="4" />
      <rect x="10" y="10" width="4" height="4" />
      <rect x="10" y="17" width="4" height="4" />
    </svg>
  )
}

export function AddToHomeScreenPrompt({ active }: { active: boolean }) {
  const [platform, setPlatform] = useState<MobilePlatform>(null)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [suppressed, setSuppressed] = useState(true)
  const [readyToShow, setReadyToShow] = useState(false)
  const [dontShowAgain, setDontShowAgain] = useState(false)
  const wasActiveRef = useRef(active)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Silent fail: service worker is progressive enhancement.
      })
    }

    const permanentlyHidden =
      readStorage(localStorage, A2HS_HIDE_KEY) === '1' ||
      readStorage(localStorage, A2HS_INSTALLED_KEY) === '1'
    const sessionDismissed = readStorage(sessionStorage, A2HS_SESSION_KEY) === '1'
    const initiallySuppressed = isStandaloneMode() || permanentlyHidden || sessionDismissed

    setSuppressed(initiallySuppressed)
    const detected = detectMobilePlatform()
    setPlatform(detected)

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setDeferredPrompt(event as BeforeInstallPromptEvent)
      if (detected === null && navigator.maxTouchPoints > 0) {
        setPlatform('android')
      }
    }

    const onAppInstalled = () => {
      setSuppressed(true)
      setDeferredPrompt(null)
      writeStorage(localStorage, A2HS_INSTALLED_KEY, '1')
    }

    const standaloneQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(display-mode: standalone)')
        : null
    const onStandaloneChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onAppInstalled()
      }
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)
    standaloneQuery?.addEventListener?.('change', onStandaloneChange)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
      standaloneQuery?.removeEventListener?.('change', onStandaloneChange)
    }
  }, [])

  useEffect(() => {
    if (wasActiveRef.current && !active && dontShowAgain) {
      setSuppressed(true)
    }
    wasActiveRef.current = active
  }, [active, dontShowAgain])

  useEffect(() => {
    if (!active || suppressed || (platform !== 'ios' && platform !== 'android')) {
      setReadyToShow(false)
      return
    }
    const timer = window.setTimeout(() => {
      setReadyToShow(true)
    }, 450)
    return () => window.clearTimeout(timer)
  }, [active, suppressed, platform])

  if (!active || suppressed || !readyToShow || (platform !== 'ios' && platform !== 'android')) {
    return null
  }

  const handleToggleDontShowAgain = () => {
    const next = !dontShowAgain
    setDontShowAgain(next)
    if (next) {
      writeStorage(localStorage, A2HS_HIDE_KEY, '1')
    } else {
      removeStorage(localStorage, A2HS_HIDE_KEY)
    }
  }

  const handleDismiss = () => {
    setSuppressed(true)
    writeStorage(sessionStorage, A2HS_SESSION_KEY, '1')
    if (dontShowAgain) {
      writeStorage(localStorage, A2HS_HIDE_KEY, '1')
    }
  }

  const handleInstall = async () => {
    const promptEvent = deferredPrompt
    if (!promptEvent) return
    try {
      await promptEvent.prompt()
      const choice = await promptEvent.userChoice
      setDeferredPrompt(null)
      if (choice.outcome === 'accepted') {
        setSuppressed(true)
        writeStorage(localStorage, A2HS_INSTALLED_KEY, '1')
      }
    } catch {
      setDeferredPrompt(null)
    }
  }

  return (
    <aside role="region" aria-label="Add to Home Screen" className="arcade-frame a2hs-banner">
      <div className="a2hs-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/apple-touch-icon.png"
          alt=""
          width={36}
          height={36}
          className="a2hs-icon"
          aria-hidden="true"
        />
        <div className="a2hs-content">
          <p className="a2hs-title">Add to Home Screen</p>
          <p className="a2hs-copy">
            {deferredPrompt ? (
              'Install Market Hustle on your home screen for instant full-screen access.'
            ) : platform === 'ios' ? (
              <>
                Tap <IosShareIcon /> <strong>Share</strong>, then{' '}
                <strong>Add to Home Screen</strong> for quick access.
              </>
            ) : (
              <>
                Tap <AndroidMenuIcon /> <strong>Menu</strong>, then{' '}
                <strong>Add to Home screen</strong> for quick access.
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          className="arcade-frame a2hs-close"
          aria-label="Close notification"
          onClick={handleDismiss}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 10 10"
            shapeRendering="crispEdges"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2h2v2h2v2H8V8H6V6H4v2H2v2H0V8h2V6h2V4H2V2H0z" />
          </svg>
        </button>
      </div>
      {deferredPrompt && (
        <button type="button" className="arcade-key a2hs-action" onClick={() => void handleInstall()}>
          Add to Home Screen
        </button>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={dontShowAgain}
        className="menu-recap a2hs-toggle"
        onClick={handleToggleDontShowAgain}
      >
        <span>Don&apos;t show again</span>
        <span aria-hidden="true">{dontShowAgain ? 'ON' : 'OFF'}</span>
      </button>
    </aside>
  )
}
