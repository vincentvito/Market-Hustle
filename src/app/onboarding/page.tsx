'use client'

import { useState, useEffect, useCallback, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArcadePage } from '@/components/game/ui/ArcadePanel'
import { useAuth } from '@/contexts/AuthContext'
import { loadUserState, saveUserState, markAsRegistered } from '@/lib/game/persistence'
import { suggestUsernameCandidate } from '@/lib/usernames'

function OnboardingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, profile, loading, refreshProfile } = useAuth()

  const [username, setUsername] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [available, setAvailable] = useState<boolean | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const prefilledRef = useRef(false)

  useEffect(() => {
    if (!user || profile?.username || prefilledRef.current || username) return
    prefilledRef.current = true
    const suggested = suggestUsernameCandidate(
      typeof window !== 'undefined' ? localStorage.getItem('mh_username') : null,
      user.name,
      user.email
    )
    if (suggested) setUsername(suggested)
  }, [user, profile?.username, username])

  // Local stats preview
  const [localStats, setLocalStats] = useState<{
    totalGamesPlayed: number
    bestNetWorth: number
    winCount: number
  } | null>(null)

  // Load local stats on mount
  useEffect(() => {
    const userState = loadUserState()
    if (userState.totalGamesPlayed > 0) {
      setLocalStats({
        totalGamesPlayed: userState.totalGamesPlayed,
        bestNetWorth: userState.bestNetWorth,
        winCount: userState.winCount,
      })
    }
  }, [])

  // Redirect logic
  useEffect(() => {
    if (loading) return

    // Not logged in - redirect to home
    if (!user) {
      router.replace('/')
      return
    }

    // Already has username - skip onboarding
    if (profile?.username) {
      const next = searchParams.get('next') || '/'
      router.replace(next)
    }
  }, [loading, user, profile?.username, router, searchParams])

  // Debounced username check
  const checkUsername = useCallback(async (value: string) => {
    if (!value || value.length < 3) {
      setAvailable(null)
      return
    }

    setChecking(true)
    setError(null)

    try {
      const response = await fetch('/api/username/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: value }),
      })

      const data = await response.json()
      setAvailable(data.available)
      if (!data.available && data.reason) {
        setError(data.reason)
      }
    } catch {
      setError('Failed to check username')
    } finally {
      setChecking(false)
    }
  }, [])

  // Debounce username check
  useEffect(() => {
    const timer = setTimeout(() => {
      if (username.length >= 3) {
        checkUsername(username)
      } else {
        setAvailable(null)
        setError(null)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [username, checkUsername])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!available || submitting) return

    setSubmitting(true)
    setError(null)

    try {
      // Check if migration already happened (e.g., in AuthContext)
      const alreadyMigrated = localStorage.getItem('mh_migration_completed')

      // Get local stats to migrate (only if not already migrated)
      const userState = loadUserState()
      const statsToMigrate = !alreadyMigrated && userState.totalGamesPlayed > 0 ? {
        totalGamesPlayed: userState.totalGamesPlayed,
        totalEarnings: userState.totalEarnings,
        bestNetWorth: userState.bestNetWorth,
        winCount: userState.winCount,
        winStreak: userState.winStreak || 0,
        currentStreak: userState.currentStreak || 0,
      } : undefined

      const response = await fetch('/api/username/set', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, localStats: statsToMigrate }),
      })

      const data = await response.json()

      if (!data.success) {
        setError(data.error || 'Failed to set username')
        return
      }

      // Clear local stats after successful migration
      if (statsToMigrate) {
        const clearedState = {
          ...userState,
          totalGamesPlayed: 0,
          totalEarnings: 0,
          bestNetWorth: 0,
          winCount: 0,
          winStreak: 0,
          currentStreak: 0,
          gameHistory: [],
        }
        // Mark as registered (no longer anonymous)
        const registeredState = markAsRegistered(clearedState)
        saveUserState(registeredState)

        // Mark migration as completed
        localStorage.setItem('mh_migration_completed', 'true')
      } else {
        // Just mark as registered if no stats to migrate
        const updatedState = markAsRegistered(userState)
        saveUserState(updatedState)
      }

      // Refresh profile to get the new username
      await refreshProfile()

      // Redirect to next page (or home with autostart if applicable)
      const next = searchParams.get('next') || '/'
      const autostart = searchParams.get('autostart')

      if (autostart) {
        // Store autostart intent and redirect
        sessionStorage.setItem('autostart', autostart)
        router.replace(`/?autostart=${autostart}`)
      } else {
        router.replace(next)
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <OnboardingFallback />
  if (!user || profile?.username) return null

  return (
    <ArcadePage title="Choose a username" art="profile">
      <form onSubmit={handleSubmit} className="menu-stack">
        <p className="menu-lead">Your username appears on the leaderboards. You can’t change it later.</p>
        {localStats && (
          <div>
            <h3 className="menu-label">Your stats will be saved</h3>
            <dl className="menu-stats">
              <div><dt>Best net worth</dt><dd>${localStats.bestNetWorth.toLocaleString('en-US')}</dd></div>
              <div><dt>Games played</dt><dd>{localStats.totalGamesPlayed}</dd></div>
              <div><dt>Wins</dt><dd>{localStats.winCount}</dd></div>
            </dl>
          </div>
        )}
        <label>
          <span className="menu-label">Username</span>
          <input
            type="text"
            className="menu-input"
            value={username}
            onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
            maxLength={15}
            placeholder="trader_joe"
            autoComplete="username"
          />
        </label>
        <p className="menu-muted" role="status">
          {checking ? 'Checking availability…' : available === true ? 'Username available' :
            available === false ? 'Username unavailable' : 'Use 3–15 letters, numbers or underscores.'}
        </p>
        {error && <p className="menu-error" role="alert">{error}</p>}
        <button className="arcade-key" type="submit" disabled={!available || submitting || checking}>
          {submitting ? 'Setting up…' : 'Complete setup'}
        </button>
      </form>
    </ArcadePage>
  )
}

function OnboardingFallback() {
  return <ArcadePage art="profile" title="Player profile"><p className="menu-lead">Loading…</p></ArcadePage>
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<OnboardingFallback />}>
      <OnboardingContent />
    </Suspense>
  )
}
