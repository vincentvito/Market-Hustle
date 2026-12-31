'use client'

import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { authClient } from '@/lib/auth-client'
import { loadUserState, saveUserState } from '@/lib/game/persistence'
import type { GameResultData } from '@/lib/game/authBridge'

export interface AuthUser {
  id: string
  email: string
  name: string
  emailVerified?: boolean
  image?: string | null
}

interface Profile {
  id: string
  username: string | null
  tier: 'free' | 'pro'
  total_games_played: number
  total_earnings: number
  best_net_worth: number
  win_count: number
  win_streak: number
  current_streak: number
  games_played_today: number
  last_played_date: string | null
  selected_theme?: string
  selected_duration?: number
  unlocked_achievements?: string[]
}

interface AuthContextType {
  user: AuthUser | null
  session: unknown | null
  profile: Profile | null
  loading: boolean
  needsOnboarding: boolean
  sendOtp: (email: string) => Promise<{ error: Error | null }>
  verifyOtp: (email: string, token: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  refreshSession: (shouldMigrate?: boolean) => Promise<AuthUser | null>
  refreshProfile: () => Promise<Profile | null>
  updateSettings: (settings: { duration: number }) => Promise<void>
  migrateLocalStats: () => Promise<void>
  incrementGamesPlayed: () => Promise<void>
  recordGameEnd: (finalNetWorth: number, isWin: boolean, gameData?: GameResultData) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [session, setSession] = useState<unknown | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [profileLoading, setProfileLoading] = useState(false)
  const cancelledRef = useRef(false)
  const userRef = useRef<AuthUser | null>(null)
  userRef.current = user

  const fetchProfile = useCallback(async (): Promise<Profile | null> => {
    try {
      const res = await fetch('/api/profile')
      if (!res.ok) return null
      const data = await res.json()
      return data.profile as Profile | null
    } catch (error) {
      console.error('Error fetching profile:', error)
      return null
    }
  }, [])

  const migrateLocalStats = useCallback(async () => {
    if (typeof window !== 'undefined' && localStorage.getItem('mh_migration_completed')) {
      return
    }

    const localState = loadUserState()
    if (localState.totalGamesPlayed === 0 && (!localState.gameHistory || localState.gameHistory.length === 0)) {
      return
    }

    try {
      const res = await fetch('/api/profile/migrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stats: {
            totalGamesPlayed: localState.totalGamesPlayed,
            totalEarnings: localState.totalEarnings,
            bestNetWorth: localState.bestNetWorth,
            winCount: localState.winCount,
            winStreak: localState.winStreak || 0,
            currentStreak: localState.currentStreak || 0,
          },
          gameHistory: localState.gameHistory || [],
        }),
      })

      if (!res.ok) {
        console.error('Error migrating stats:', await res.text())
        return
      }
    } catch (error) {
      console.error('Error migrating stats:', error)
      return
    }

    saveUserState({
      ...localState,
      totalGamesPlayed: 0,
      totalEarnings: 0,
      bestNetWorth: 0,
      winCount: 0,
      winStreak: 0,
      currentStreak: 0,
      gameHistory: [],
    })

    if (typeof window !== 'undefined') {
      localStorage.setItem('mh_migration_completed', 'true')
    }
  }, [])

  const loadProfile = useCallback(async (shouldMigrate: boolean) => {
    setProfileLoading(true)
    const profileData = await fetchProfile()
    if (cancelledRef.current) return
    setProfile(profileData)

    if (profileData) {
      import('@/lib/posthog').then(({ getPostHogClient }) => {
        getPostHogClient()?.people.set({
          tier: profileData.tier,
          username: profileData.username,
          total_games_played: profileData.total_games_played,
        })
      })
    }

    if (shouldMigrate) {
      try {
        await migrateLocalStats()
        if (cancelledRef.current) return
        const updated = await fetchProfile()
        if (!cancelledRef.current) setProfile(updated)
      } catch (error) {
        if (!cancelledRef.current) console.error('Error migrating local stats:', error)
      }
    }
    if (!cancelledRef.current) setProfileLoading(false)
  }, [fetchProfile, migrateLocalStats])

  const refreshProfile = useCallback(async (): Promise<Profile | null> => {
    if (!userRef.current) return null
    const profileData = await fetchProfile()
    if (profileData) {
      setProfile(profileData)
    }
    return profileData
  }, [fetchProfile])

  const refreshSession = useCallback(async (shouldMigrate = false): Promise<AuthUser | null> => {
    try {
      const res = await authClient.getSession()
      const data = res?.data
      const signedInUser = (data?.user as AuthUser | undefined) ?? null
      userRef.current = signedInUser
      setSession(data?.session ?? null)
      setUser(signedInUser)

      if (signedInUser) {
        if (shouldMigrate) {
          import('@/lib/posthog').then(({ getPostHogClient, capture }) => {
            const ph = getPostHogClient()
            ph?.identify(signedInUser.id, { email: signedInUser.email })
            capture('auth_signed_in')
          })
        }
        await loadProfile(Boolean(shouldMigrate))
      } else {
        setProfile(null)
      }
      return signedInUser
    } catch {
      return null
    }
  }, [loadProfile])

  useEffect(() => {
    cancelledRef.current = false

    authClient
      .getSession()
      .then(async (res) => {
        if (cancelledRef.current) return
        const data = res?.data
        const signedInUser = (data?.user as AuthUser | undefined) ?? null
        userRef.current = signedInUser
        setSession(data?.session ?? null)
        setUser(signedInUser)

        // Keep Play and Upgrade gated until the returning player's tier is known.
        if (signedInUser) {
          await loadProfile(false)
        }
        if (!cancelledRef.current) setLoading(false)
      })
      .catch(() => {
        if (!cancelledRef.current) {
          userRef.current = null
          setSession(null)
          setUser(null)
          setLoading(false)
        }
      })

    return () => {
      cancelledRef.current = true
    }
  }, [loadProfile])

  const sendOtp = async (email: string) => {
    const { error } = await authClient.emailOtp.sendVerificationOtp({
      email: email.trim().toLowerCase(),
      type: 'sign-in',
    })
    return { error: error ? new Error(error.message || 'Failed to send code') : null }
  }

  const verifyOtp = async (email: string, token: string) => {
    const { data, error } = await authClient.signIn.emailOtp({
      email: email.trim().toLowerCase(),
      otp: token.trim(),
    })
    if (error) {
      return { error: new Error(error.message || 'Invalid verification code') }
    }

    const signedInUser = (data?.user as AuthUser | undefined) ?? null
    if (!signedInUser) return { error: new Error('Sign-in failed. Please try again.') }
    userRef.current = signedInUser
    setUser(signedInUser)
    setSession(data ?? null)

    import('@/lib/posthog').then(({ getPostHogClient, capture }) => {
      const ph = getPostHogClient()
      ph?.identify(signedInUser.id, { email: signedInUser.email })
      capture('auth_signed_in')
    })
    await loadProfile(true)

    return { error: null }
  }

  const signOut = async () => {
    import('@/lib/posthog').then(({ getPostHogClient, capture }) => {
      capture('auth_signed_out')
      getPostHogClient()?.reset()
    })
    await authClient.signOut().catch(() => {})
    userRef.current = null
    setUser(null)
    setSession(null)
    setProfile(null)
  }

  const updateSettings = async (settings: { duration: number }) => {
    if (!user) return

    try {
      const res = await fetch('/api/profile/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      if (res.ok) {
        setProfile(prev => prev ? { ...prev, selected_duration: settings.duration } : null)
      } else {
        console.error('Error updating settings:', await res.text())
      }
    } catch (error) {
      console.error('Error updating settings:', error)
    }
  }

  const incrementGamesPlayed = useCallback(async () => {
    if (!user) return

    try {
      const res = await fetch('/api/profile/increment-played', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      })

      if (res.ok) {
        await refreshProfile()
      } else if (res.status !== 429) {
        console.error('Error incrementing games played:', await res.text())
      }
    } catch (error) {
      console.error('Error incrementing games played:', error)
    }
  }, [user, refreshProfile])

  const recordGameEnd = useCallback(
    async (finalNetWorth: number, isWin: boolean, gameData?: GameResultData) => {
      if (!user || !profile) return

      try {
        const res = await fetch('/api/profile/record-game', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: profile.username,
            finalNetWorth,
            isWin,
            profileStats: {
              total_games_played: profile.total_games_played,
              total_earnings: profile.total_earnings,
              best_net_worth: profile.best_net_worth,
              win_count: profile.win_count,
            },
            gameData,
          }),
        })

        if (!res.ok) {
          console.error('Error recording game:', await res.text())
        }

        await refreshProfile()
      } catch (error) {
        console.error('Error recording game end:', error)
      }
    },
    [user, profile, refreshProfile]
  )

  const needsOnboarding = !!user && !profileLoading && !profile?.username

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        needsOnboarding,
        sendOtp,
        verifyOtp,
        signOut,
        refreshSession,
        refreshProfile,
        updateSettings,
        migrateLocalStats,
        incrementGamesPlayed,
        recordGameEnd,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
