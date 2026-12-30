'use client'

import { useEffect, useState, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export function PaymentSuccessHandler() {
  const searchParams = useSearchParams()
  const { user, profile, loading: authLoading, refreshProfile } = useAuth()
  const [showSuccess, setShowSuccess] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [polling, setPolling] = useState(false)
  const [guestEmail, setGuestEmail] = useState<string | null>(null)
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
        await refreshProfile()
        if (attempts >= 15) {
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
            if (data.email && !cancelled) {
              setGuestEmail(data.email)
            }
          }
        } catch {
          // Fall back to webhook polling below.
        } finally {
          if (!cancelled) setVerifying(false)
        }
      }

      if (user) {
        await refreshProfile()
        if (!cancelled && profile?.tier !== 'pro') {
          startPolling()
        }
      }
    }

    runVerification()

    return () => {
      cancelled = true
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [showSuccess, authLoading, user, profile?.tier, refreshProfile])

  const isPro = profile?.tier === 'pro'
  useEffect(() => {
    if (isPro && pollRef.current) {
      clearInterval(pollRef.current)
      setPolling(false)
    }
  }, [isPro])

  if (!showSuccess) return null

  const isBusy = verifying || polling

  return (
    <>
      <div
        onClick={() => setShowSuccess(false)}
        className="fixed inset-0 bg-black/80 z-[400]"
      />

      <div className="fixed inset-0 flex items-center justify-center z-[401] p-4">
        <div className="bg-mh-bg border-2 border-mh-profit-green rounded-lg p-6 max-w-md w-full text-center">
          {isPro ? (
            <>
              <div className="text-4xl mb-4">
                {"🎉"}
              </div>
              <h2 className="text-mh-profit-green text-xl font-bold mb-2">
                WELCOME TO PRO!
              </h2>
              <p className="text-mh-text-main text-sm mb-4">
                Your Pro access is now active. Enjoy unlimited games, extended modes, and all premium features!
              </p>
              <div className="text-mh-profit-green text-xs space-y-1 mb-6 text-left bg-mh-profit-green/10 p-3 rounded">
                <div>{"✓"} Unlimited daily games</div>
                <div>{"✓"} 45 & 60-day career modes</div>
                <div>{"✓"} Short selling & leverage</div>
                <div>{"✓"} Career statistics</div>
              </div>
            </>
          ) : user && isBusy ? (
            <>
              <div className="text-4xl mb-4">
                {"✓"}
              </div>
              <h2 className="text-mh-profit-green text-xl font-bold mb-2">
                PAYMENT SUCCESSFUL!
              </h2>
              <p className="text-mh-text-main text-sm mb-4">
                Activating your Pro access...
              </p>
              <div className="flex justify-center mb-4">
                <div className="w-6 h-6 border-2 border-mh-profit-green border-t-transparent rounded-full animate-spin" />
              </div>
            </>
          ) : user ? (
            <>
              <div className="text-4xl mb-4">
                {"✓"}
              </div>
              <h2 className="text-mh-profit-green text-xl font-bold mb-2">
                PAYMENT SUCCESSFUL!
              </h2>
              <p className="text-mh-text-main text-sm mb-4">
                Your payment was processed. Your Pro features will activate shortly.
              </p>
            </>
          ) : (
            <>
              <div className="text-4xl mb-4">
                {"✓"}
              </div>
              <h2 className="text-mh-profit-green text-xl font-bold mb-2">
                PAYMENT SUCCESSFUL!
              </h2>
              <p className="text-mh-text-main text-sm mb-4">
                Your payment was processed successfully.
              </p>
              <div className="text-yellow-500 text-sm mb-4 bg-yellow-500/10 p-3 rounded">
                <div className="font-bold mb-1">{"📧"} Check your email to sign in</div>
                <div className="text-xs text-mh-text-dim">
                  {guestEmail
                    ? `We sent a sign-in link to ${guestEmail}. Click it to access your Pro features.`
                    : "We've sent a sign-in link to your email. Click it to access your Pro features."}
                </div>
              </div>
            </>
          )}

          <button
            onClick={() => setShowSuccess(false)}
            className="w-full py-3 bg-mh-profit-green text-mh-bg font-bold text-sm rounded cursor-pointer hover:bg-mh-profit-green/90"
          >
            {isPro ? 'START PLAYING' : isBusy ? 'PLEASE WAIT...' : 'GOT IT'}
          </button>
        </div>
      </div>
    </>
  )
}
