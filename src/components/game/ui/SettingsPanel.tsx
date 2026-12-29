'use client'

import { useState, useEffect } from 'react'
import { useGame } from '@/hooks/useGame'
import { useAuth } from '@/contexts/AuthContext'
import { loadUserState } from '@/lib/game/persistence'
import type { GameTheme, UserState } from '@/lib/game/userState'
import { AuthModal } from '@/components/auth/AuthModal'
import { ArcadeDialog } from './ArcadePanel'

function formatCurrency(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`
  }
  return `$${value.toFixed(0)}`
}

const THEMES = [
  ['arcade', 'Pixel Arcade'],
  ['modern3', 'Modern'],
  ['bloomberg', 'Bloomberg'],
  ['modern3list', 'List View'],
] as const

const TABS = ['Play', 'Career', 'Account'] as const

export function SettingsPanel() {
  const { showSettings, setShowSettings, userTier, selectedDuration, setSelectedDuration, selectedTheme, setSelectedTheme, showPortfolioBeforeAdvance, setShowPortfolioBeforeAdvance } = useGame()
  const { user, profile, signOut, loading: authLoading, updateSettings } = useAuth()

  const handleDurationChange = (duration: 30 | 45 | 60) => {
    setSelectedDuration(duration)
    if (user) {
      updateSettings({ duration })
    }
  }

  const handleThemeChange = (theme: GameTheme) => {
    setSelectedTheme(theme)
    if (user) {
      updateSettings({ theme })
    }
  }
  const [tab, setTab] = useState<typeof TABS[number]>('Play')
  const [userStats, setUserStats] = useState<UserState | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    if (showSettings) {
      setTab('Play')
      setUserStats(loadUserState())
    }
  }, [showSettings])

  const gamesPlayed = userStats?.totalGamesPlayed ?? 0
  const bestNetWorth = userStats?.bestNetWorth ?? 0
  const totalProfit = userStats?.totalEarnings ?? 0
  const winCount = userStats?.winCount ?? 0
  const winRate = gamesPlayed > 0 ? Math.round((winCount / gamesPlayed) * 100) : 0
  const winStreak = userStats?.winStreak ?? 0

  const gameHistory = userStats?.gameHistory ?? []

  if (!showSettings) return null

  return (
    <>
      <ArcadeDialog title="Settings" art="settings" onClose={() => setShowSettings(false)}>
        <div className="menu-options menu-tabs" role="group" aria-label="Settings section">
          {TABS.map(name => (
            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>
          ))}
        </div>
        {tab === 'Play' && (
          <div className="menu-stack">
            <fieldset>
              <legend className="menu-label">Career length</legend>
              <div className="menu-options">
                {([30, 45, 60] as const).map((days, i) => (
                  <button key={days} aria-pressed={selectedDuration === days} onClick={() => handleDurationChange(days)}>
                    {days} days
                    <small>{['Standard', 'Extended', 'Marathon'][i]}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="menu-label">Game layout</legend>
              <div className="menu-options menu-themes">
                {THEMES.map(([theme, label]) => (
                  <button key={theme} aria-pressed={selectedTheme === theme} onClick={() => handleThemeChange(theme)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <button
              className="menu-recap"
              role="switch"
              aria-checked={showPortfolioBeforeAdvance}
              onClick={() => setShowPortfolioBeforeAdvance(!showPortfolioBeforeAdvance)}
            >
              <span>
                <span className="menu-label">Portfolio recap</span>
                Review your positions before advancing a day.
              </span>
              <span aria-hidden="true">{showPortfolioBeforeAdvance ? 'ON' : 'OFF'}</span>
            </button>
            <button className="arcade-key" onClick={() => setShowSettings(false)}>Done</button>
          </div>
        )}
        {tab === 'Career' && (
          <div className="menu-stack">
            <dl className="menu-stats">
              <div><dt>Lifetime earnings</dt><dd>{formatCurrency(totalProfit)}</dd></div>
              <div><dt>Win rate</dt><dd>{winRate}%</dd></div>
              <div><dt>Best net worth</dt><dd>{formatCurrency(bestNetWorth)}</dd></div>
              <div><dt>Careers</dt><dd>{gamesPlayed}</dd></div>
              <div><dt>Win streak</dt><dd>{winStreak}</dd></div>
            </dl>
            <div>
              <h3 className="menu-label">Personal bests</h3>
              {gameHistory.length === 0 ? (
                <p className="menu-muted">Finish your first game to see it here.</p>
              ) : (
                <ol className="menu-rows menu-scores">
                  {[...gameHistory].sort((a, b) => b.finalNetWorth - a.finalNetWorth).slice(0, 10).map((game, i) => (
                    <li key={i}>
                      <span>#{i + 1}</span>
                      {game.duration ?? 30} days · {game.outcome === 'break_even' ? 'Even' : game.outcome === 'win' ? 'Win' : 'Loss'}
                      <output data-loss={game.finalNetWorth < 0 || undefined}>{formatCurrency(game.finalNetWorth)}</output>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <details>
              <summary className="menu-link cursor-pointer">Historical games · Coming soon</summary>
              <ul className="menu-rows">
                <li>The Roaring Twenties and the 1929 crash</li>
                <li>Arsenal of Democracy (WWII)</li>
                <li>Greed is Good (1980s)</li>
                <li>Dot-com Insanity (1995–2000)</li>
                <li>Great Financial Crisis (2007–2009)</li>
              </ul>
            </details>
          </div>
        )}
        {tab === 'Account' && (
          authLoading ? <p className="menu-empty">Loading account…</p> : user ? (
            <div className="menu-stack">
              <p className="menu-lead"><strong>{profile?.username} · {userTier === 'pro' ? 'Pro' : 'Free'}</strong><br />{user.email}</p>
              <button className="arcade-frame menu-secondary" onClick={() => signOut()}>Sign out</button>
            </div>
          ) : (
            <div className="menu-stack">
              <p className="menu-lead">Sign in to sync your stats across devices, join rooms and appear on the leaderboards.</p>
              <button className="arcade-key" onClick={() => setShowAuthModal(true)}>Sign in / Sign up</button>
            </div>
          )
        )}
      </ArcadeDialog>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
