'use client'

import { useEffect, useState, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { ArcadeDialog } from '@/components/game/ui/ArcadePanel'
import { AuthModal } from '@/components/auth/AuthModal'

export function PaymentSuccessHandler() {
  const searchParams = useSearchParams()
  const { user, profile, loading: authLoading, refreshProfile } = useAuth()
  const [showSuccess, setShowSuccess] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [polling, setPolling] = useState(false)
  const [guestEmail, setGuestEmail] = useState<string | null>(null)
  const [isNewUser, setIsNewUser] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const pendingSessionIdRef = useRef<string | null>(null)
  const verifiedRef = useRef(false)
  const pollRef = useRef<ReturnType<typeof setInterval>>()

  // Capture session_id immediately before cleaning URL parameters.
  useEffect(() => {
    const paymentStatus = searchParams.get('payment')
    if (paymentStatus !== 'success') return

    const sessionId = searchParams.get('session_id')
    if (sessionId) {
      pendingSessionIdRef.current = sessionId
    }
    setShowSuccess(true)

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.delete('payment')
      url.searchParams.delete('session_id')
      window.history.replaceState({}, '', url.toString())
    }
  }, [searchParams])

  // Once auth finishes loading, verify the Stripe session directly and refresh profile.
  useEffect(() => {
    if (!showSuccess || authLoading || verifiedRef.current) return
    verifiedRef.current = true

    let cancelled = false

    const startPolling = () => {
      if (!user || cancelled) return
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
              if (data.isNewUser) setIsNewUser(true)
            }
          }
        } catch {
          // Fall back to webhook polling below.
        } finally {
          if (!cancelled) setVerifying(false)
        }
      }

      if (user) {
        const updated = await refreshProfile()
        if (!cancelled && updated?.tier !== 'pro') {
          startPolling()
        }
      }
    }

    runVerification()

    return () => {
      cancelled = true
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [showSuccess, authLoading, user, refreshProfile])

  const isPro = profile?.tier === 'pro'
  useEffect(() => {
    if (isPro && pollRef.current) {
      clearInterval(pollRef.current)
      setPolling(false)
    }
  }, [isPro])

  if (!showSuccess) {
    return showAuthModal ? <AuthModal isOpen onClose={() => setShowAuthModal(false)} /> : null
  }

  const isBusy = verifying || polling

  return (
    <>
      <ArcadeDialog
        art="pro"
        title={isPro ? 'Welcome to Pro!' : 'Payment successful'}
        onClose={() => setShowSuccess(false)}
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
            </>
          ) : user && isBusy ? (
            <>
              <p className="menu-lead">Activating your Pro access…</p>
            </>
          ) : user ? (
            <p className="menu-lead">
              Your payment was processed. Your Pro features will activate shortly.
            </p>
          ) : isNewUser ? (
            <>
              <p className="menu-lead">Your payment was processed successfully.</p>
              <p className="menu-muted">
                {guestEmail
                  ? `We sent a sign-in link to ${guestEmail}. Click it to access your Pro features.`
                  : "We've sent a sign-in link to your email. Click it to access your Pro features."}
              </p>
            </>
          ) : (
            <>
              <p className="menu-lead">Your payment was processed successfully.</p>
              <p className="menu-muted">Sign in to access your Pro features.</p>
              <button
                className="arcade-key"
                onClick={() => {
                  setShowSuccess(false)
                  setShowAuthModal(true)
                }}
              >
                Sign in
              </button>
            </>
          )}

          <button
            className={!user && !isNewUser ? 'arcade-frame menu-secondary' : 'arcade-key'}
            onClick={() => setShowSuccess(false)}
          >
            {isPro ? 'Start playing' : isBusy ? 'Please wait…' : 'Got it'}
          </button>
        </div>
      </ArcadeDialog>
      {showAuthModal && <AuthModal isOpen onClose={() => setShowAuthModal(false)} />}
    </>
  )
}
