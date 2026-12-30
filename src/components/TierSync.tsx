'use client'

import { useEffect, useRef } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useGame } from '@/hooks/useGame'
import { loadUserState, saveUserState } from '@/lib/game/persistence'
import { setAuthBridge, clearAuthBridge } from '@/lib/game/authBridge'
import type { GameTheme } from '@/lib/game/userState'

const VALID_THEMES = new Set(['arcade', 'modern3', 'modern3list', 'bloomberg'])

export function TierSync() {
  const { profile, loading, user, incrementGamesPlayed, recordGameEnd, refreshProfile } = useAuth()
  const setUserTier = useGame(state => state.setUserTier)
  const setIsLoggedIn = useGame(state => state.setIsLoggedIn)
  const setUsername = useGame(state => state.setUsername)
  const setSelectedTheme = useGame(state => state.setSelectedTheme)
  const setSelectedDuration = useGame(state => state.setSelectedDuration)
  const initializeFromStorage = useGame(state => state.initializeFromStorage)
  const syncFromSupabase = useGame(state => state.syncFromSupabase)
  const hydratedRef = useRef(false)

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true
      initializeFromStorage()
    }
  }, [initializeFromStorage])

  useEffect(() => {
    setAuthBridge({ incrementGamesPlayed, recordGameEnd, refreshProfile })
    return () => clearAuthBridge()
  }, [incrementGamesPlayed, recordGameEnd, refreshProfile])

  useEffect(() => {
    if (loading) return

    if (user) {
      setIsLoggedIn(true)
      if (!profile) return
      setUserTier(profile.tier)

      if (profile.username) {
        setUsername(profile.username)
      }
      if (profile.selected_theme && VALID_THEMES.has(profile.selected_theme)) {
        setSelectedTheme(profile.selected_theme as GameTheme)
      }
      if (profile.selected_duration === 30 || (profile.tier === 'pro' && (profile.selected_duration === 45 || profile.selected_duration === 60))) {
        setSelectedDuration(profile.selected_duration)
      }

      syncFromSupabase({
        totalGamesPlayed: profile.total_games_played,
        gamesPlayedToday: profile.games_played_today,
        lastPlayedDate: profile.last_played_date,
      })

      const userState = loadUserState()
      if (userState.tier !== profile.tier) {
        saveUserState({ ...userState, tier: profile.tier })
      }
    } else {
      // Force free tier for logged-out users to prevent localStorage spoofing
      setIsLoggedIn(false)
      setUserTier('free')
      syncFromSupabase(null)

      const userState = loadUserState()
      if (userState.tier !== 'free') {
        saveUserState({ ...userState, tier: 'free' })
      }
    }
  }, [
    loading,
    user,
    profile,
    setUserTier,
    setIsLoggedIn,
    setUsername,
    setSelectedTheme,
    setSelectedDuration,
    syncFromSupabase,
  ])

  return null
}
