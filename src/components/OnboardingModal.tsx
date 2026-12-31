'use client'

import { ArcadeDialog } from './game/ui/ArcadePanel'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { suggestUsernameCandidate } from '@/lib/usernames'

interface OnboardingModalProps {
  suppressed?: boolean
}

export function OnboardingModal({ suppressed = false }: OnboardingModalProps) {
  const pathname = usePathname()
  const { user, needsOnboarding, loading, refreshProfile } = useAuth()
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const prefilledRef = useRef(false)

  useEffect(() => {
    if (!needsOnboarding || prefilledRef.current || input) return
    prefilledRef.current = true
    const suggested = suggestUsernameCandidate(
      typeof window !== 'undefined' ? localStorage.getItem('mh_username') : null,
      user?.name,
      user?.email
    )
    if (suggested) setInput(suggested)
  }, [needsOnboarding, input, user?.name, user?.email])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 15))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return

    const username = input.trim()
    if (username.length < 3) {
      setError('At least 3 characters')
      return
    }

    setSubmitting(true)
    setError('')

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
      } else {
        setError(data.error || 'Try a different username')
      }
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (suppressed || loading || !needsOnboarding || pathname === '/onboarding') return null

  return (
    <ArcadeDialog art="profile" title="Choose a username">
      <form onSubmit={handleSubmit} className="menu-stack">
        <p className="menu-lead">This name will appear in rooms and on the leaderboards. You can’t change it later.</p>
        <label>
          <span className="menu-label">Username</span>
          <input
            className="menu-input"
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="trader_joe"
            autoComplete="username"
            spellCheck={false}
            required
          />
        </label>
        <p className="menu-muted">Use 3–15 letters, numbers or underscores.</p>
        {error && <p className="menu-error" role="alert">{error}</p>}
        <button className="arcade-key" type="submit" disabled={submitting || input.length < 3}>
          {submitting ? 'Saving…' : 'Save username'}
        </button>
      </form>
    </ArcadeDialog>
  )
}
