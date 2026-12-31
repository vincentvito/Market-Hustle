'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { ArcadeDialog } from '@/components/game/ui/ArcadePanel'
import { AuthModal } from '@/components/auth/AuthModal'
import { activeRunKey, readRun } from '@/lib/game/activeRun'
import { suggestUsernameCandidate } from '@/lib/usernames'

interface PaymentSuccessHandlerProps {
  onOpenChange?: (open: boolean) => void
}

export function PaymentSuccessHandler({ onOpenChange }: PaymentSuccessHandlerProps) {
  const searchParams = useSearchParams()
  const { user, profile, loading: authLoading, refreshSession, refreshProfile } = useAuth()
  const [showSuccess, setShowSuccess] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [polling, setPolling] = useState(false)
  const [guestEmail, setGuestEmail] = useState<string | null>(null)
  const [existingAccount, setExistingAccount] = useState(false)
  const [stripeCustomerName, setStripeCustomerName] = useState<string | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [usernameInput, setUsernameInput] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [savingUsername, setSavingUsername] = useState(false)
  const pendingSessionIdRef = useRef<string | null>(null)
  const verifiedRef = useRef(false)
  const prefilledUsernameRef = useRef(false)
  const pollRef = useRef<ReturnType<typeof setInterval>>()

  const closeDialog = useCallback(() => {
    setShowSuccess(false)
    onOpenChange?.(false)
  }, [onOpenChange])

  useEffect(() => {
    return () => {
      onOpenChange?.(false)
    }
  }, [onOpenChange])

  // Capture session_id immediately before cleaning URL parameters.
  useEffect(() => {
    const paymentStatus = searchParams.get('payment')
    if (paymentStatus !== 'success') return

    const sessionId = searchParams.get('session_id')
    if (sessionId) {
      pendingSessionIdRef.current = sessionId
    }
    setShowSuccess(true)
    onOpenChange?.(true)

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.delete('payment')
      url.searchParams.delete('session_id')
      window.history.replaceState({}, '', url.toString())
    }
  }, [searchParams, onOpenChange])

  // Once auth finishes loading, verify the Stripe session directly and refresh session/profile.
  useEffect(() => {
    if (!showSuccess || authLoading || verifiedRef.current) return
    verifiedRef.current = true

    let cancelled = false

    const startPolling = () => {
      if (cancelled) return
      setPolling(true)
      let attempts = 0
      pollRef.current = setInterval(async () => {
        attempts++
        const updated = await refreshProfile()
        if (updated?.tier === 'pro' || attempts >= 15) {
          clearInterval(pollRef.current)
          if (!cancelled) setPolling(false)
        }
      }, 2000)
    }

    const runVerification = async () => {
      const sessionId = pendingSessionIdRef.current
      let autoSignedIn = false

      if (sessionId) {
        setVerifying(true)
        try {
          const res = await fetch('/api/stripe/verify-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          })
          if (res.ok) {
            const data = await res.json()
            if (!cancelled) {
              if (data.email) setGuestEmail(data.email)
              if (data.existingAccount) setExistingAccount(true)
              if (data.customerName) setStripeCustomerName(data.customerName)
            }
            if (data.autoSignedIn) {
              autoSignedIn = true
              if (data.userId && typeof window !== 'undefined') {
                const guestKey = activeRunKey()
                const userKey = activeRunKey(data.userId)
                const guestRun = readRun(guestKey)
                if (guestRun && !readRun(userKey)) {
                  try {
                    localStorage.setItem(userKey, JSON.stringify({ ...guestRun, guestPlaysLeft: null }))
                    localStorage.removeItem(guestKey)
                  } catch {
                    // Ignore storage quota errors.
                  }
                }
              }
              await refreshSession(true)
            }
          }
        } catch {
          // Fall back to webhook polling below.
        } finally {
          if (!cancelled) setVerifying(false)
        }
      }

      if (!cancelled && (user || autoSignedIn)) {
        const updated = await refreshProfile()
        if (!cancelled && updated?.tier !== 'pro') {
          startPolling()
        }
      }
    }

    void runVerification()

    return () => {
      cancelled = true
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [showSuccess, authLoading, user, refreshSession, refreshProfile])

  const isPro = profile?.tier === 'pro'
  const needsUsername = Boolean(isPro && user && profile && !profile.username)

  useEffect(() => {
    if (isPro && pollRef.current) {
      clearInterval(pollRef.current)
      setPolling(false)
    }
  }, [isPro])

  useEffect(() => {
    if (!needsUsername || prefilledUsernameRef.current || usernameInput) return
    prefilledUsernameRef.current = true
    const suggested = suggestUsernameCandidate(
      typeof window !== 'undefined' ? localStorage.getItem('mh_username') : null,
      stripeCustomerName,
      user?.name,
      user?.email
    )
    if (suggested) setUsernameInput(suggested)
  }, [needsUsername, usernameInput, stripeCustomerName, user?.name, user?.email])

  const handleUsernameSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (savingUsername) return

    const username = usernameInput.trim()
    if (username.length < 3) {
      setUsernameError('At least 3 characters')
      return
    }

    setSavingUsername(true)
    setUsernameError('')

    try {
      const res = await fetch('/api/username/set', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username }),
      })
      const data = await res.json()

      if (data.success) {
        localStorage.setItem('mh_username', username)
        const { useGame } = await import('@/hooks/useGame')
        useGame.getState().setUsername(username)
        await refreshProfile()
        closeDialog()
      } else {
        setUsernameError(data.error || 'Try a different username')
      }
    } catch {
      setUsernameError('Something went wrong. Try again.')
    } finally {
      setSavingUsername(false)
    }
  }

  if (!showSuccess) {
    return showAuthModal ? (
      <AuthModal
        isOpen
        initialEmail={guestEmail ?? undefined}
        autoSendOtp={existingAccount && Boolean(guestEmail)}
        onClose={() => setShowAuthModal(false)}
      />
    ) : null
  }

  const isBusy = verifying || polling

  return (
    <>
      <ArcadeDialog
        art="pro"
        title={isPro ? 'Welcome to Pro!' : existingAccount && !user ? 'Your Pro upgrade is active' : 'Payment successful'}
        onClose={closeDialog}
      >
        <div className="menu-stack">
          {isPro ? (
            <>
              <p className="menu-lead">
                Your Pro access is now active. Enjoy unlimited games, extended modes, and all premium features.
              </p>
              <ul className="menu-rows">
                <li>Unlimited daily games</li>
                <li>45 &amp; 60-day career modes</li>
                <li>Short selling &amp; 10× leverage</li>
                <li>Career statistics</li>
              </ul>
              {needsUsername ? (
                <form onSubmit={handleUsernameSubmit} className="menu-stack">
                  <label>
                    <span className="menu-label">Choose your username</span>
                    <input
                      className="menu-input"
                      type="text"
                      value={usernameInput}
                      onChange={e => {
                        setUsernameInput(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 15))
                        setUsernameError('')
                      }}
                      placeholder="trader_joe"
                      autoComplete="username"
                      spellCheck={false}
                      required
                    />
                  </label>
                  <p className="menu-muted">Appears in rooms and on the leaderboards. You can’t change it later.</p>
                  {usernameError && <p className="menu-error" role="alert">{usernameError}</p>}
                  <button className="arcade-key" type="submit" disabled={savingUsername || usernameInput.length < 3}>
                    {savingUsername ? 'Saving…' : 'Confirm & start playing'}
                  </button>
                </form>
              ) : (
                <button className="arcade-key" onClick={closeDialog}>
                  Start playing
                </button>
              )}
            </>
          ) : user && isBusy ? (
            <>
              <p className="menu-lead">Activating your Pro access…</p>
              <button className="arcade-key" onClick={closeDialog}>
                Please wait…
              </button>
            </>
          ) : user ? (
            <>
              <p className="menu-lead">
                Your payment was processed. Your Pro features will activate shortly.
              </p>
              <button className="arcade-key" onClick={closeDialog}>
                Got it
              </button>
            </>
          ) : verifying ? (
            <>
              <p className="menu-lead">Activating your Pro access…</p>
              <button className="arcade-key" onClick={closeDialog}>
                Please wait…
              </button>
            </>
          ) : existingAccount ? (
            <>
              <p className="menu-lead">
                {guestEmail
                  ? `This email (${guestEmail}) already has an account. Enter a quick verification code to sign in to Pro.`
                  : 'This email already has an account. Enter a quick verification code to sign in to Pro.'}
              </p>
              <button
                className="arcade-key"
                onClick={() => {
                  closeDialog()
                  setShowAuthModal(true)
                }}
              >
                Send verification code
              </button>
              <button className="arcade-frame menu-secondary" onClick={closeDialog}>
                Later
              </button>
            </>
          ) : (
            <>
              <p className="menu-lead">Your payment was processed successfully.</p>
              <p className="menu-muted">
                {guestEmail
                  ? `We sent a sign-in link to ${guestEmail}. Click it or sign in below to access your Pro features.`
                  : 'Check your email for a sign-in link, or sign in below to access your Pro features.'}
              </p>
              <button
                className="arcade-key"
                onClick={() => {
                  closeDialog()
                  setShowAuthModal(true)
                }}
              >
                Sign in
              </button>
              <button className="arcade-frame menu-secondary" onClick={closeDialog}>
                Got it
              </button>
            </>
          )}
        </div>
      </ArcadeDialog>
      {showAuthModal && (
        <AuthModal
          isOpen
          initialEmail={guestEmail ?? undefined}
          autoSendOtp={existingAccount && Boolean(guestEmail)}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </>
  )
}
