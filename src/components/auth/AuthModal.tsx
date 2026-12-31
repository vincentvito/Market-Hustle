'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArcadeDialog } from '@/components/game/ui/ArcadePanel'
import { useAuth } from '@/contexts/AuthContext'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onVerified?: () => void
  initialEmail?: string
  autoSendOtp?: boolean
}

export function AuthModal({ isOpen, ...props }: AuthModalProps) {
  return isOpen ? <SignInForm {...props} /> : null
}

function SignInForm({ onClose, onVerified, initialEmail, autoSendOtp }: Omit<AuthModalProps, 'isOpen'>) {
  const [email, setEmail] = useState(initialEmail ?? '')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otpCode, setOtpCode] = useState('')

  const { sendOtp, verifyOtp } = useAuth()

  // Only this instance can continue an upgrade. Ignore late responses after dismissal.
  const active = useRef(true)
  useLayoutEffect(() => {
    active.current = true
    return () => { active.current = false }
  }, [])

  const autoSentRef = useRef(false)
  useEffect(() => {
    if (!autoSendOtp || !initialEmail || autoSentRef.current) return
    autoSentRef.current = true
    setLoading(true)
    setError(null)
    sendOtp(initialEmail)
      .then(({ error: sendError }) => {
        if (!active.current) return
        if (sendError) {
          setError(sendError.message)
        } else {
          setOtpSent(true)
        }
      })
      .catch(() => {
        if (active.current) setError('An unexpected error occurred')
      })
      .finally(() => {
        if (active.current) setLoading(false)
      })
  }, [autoSendOtp, initialEmail, sendOtp])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { error } = await sendOtp(email)
      if (error) {
        setError(error.message)
      } else {
        setOtpSent(true)
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { error } = await verifyOtp(email, otpCode.trim())
      if (error) {
        setError(error.message)
      } else if (active.current) {
        handleClose()
        onVerified?.()
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    active.current = false
    onClose()
  }

  const handleResend = async () => {
    setError(null)
    setLoading(true)
    try {
      const { error } = await sendOtp(email)
      if (error) {
        setError(error.message)
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ArcadeDialog art="login" title={otpSent ? 'Enter code' : 'Sign in'} onClose={handleClose}>
      <form className="menu-stack" onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
        {otpSent ? (
          <>
            <p className="menu-lead">We sent a code to <strong>{email}</strong>.</p>
            <label>
              <span className="menu-label">Verification code</span>
              <input
                key="code"
                className="menu-input menu-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otpCode}
                onChange={e => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                required
                autoFocus
              />
            </label>
          </>
        ) : (
          <>
            <p className="menu-lead">Enter your email to sign in or create a free account. We’ll send you a code.</p>
            <label>
              <span className="menu-label">Email</span>
              <input
                key="email"
                className="menu-input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </label>
          </>
        )}
        {error && <p className="menu-error" role="alert">{error}</p>}
        <button className="arcade-key" type="submit" disabled={loading || (otpSent && otpCode.length < 6)}>
          {otpSent ? (loading ? 'Verifying…' : 'Verify code') : (loading ? 'Sending…' : 'Send verification code')}
        </button>
        {otpSent && (
          <div className="flex justify-around">
            <button type="button" className="menu-link" disabled={loading} onClick={handleResend}>Resend code</button>
            <button type="button" className="menu-link" disabled={loading} onClick={() => {
              setOtpSent(false)
              setOtpCode('')
              setError(null)
            }}>Change email</button>
          </div>
        )}
      </form>
    </ArcadeDialog>
  )
}
