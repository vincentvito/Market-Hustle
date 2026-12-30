'use client'

import { useState, useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useGame } from '@/hooks/useGame'
import { useAuth } from '@/contexts/AuthContext'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { loadUserState } from '@/lib/game/persistence'
import type { GameTheme, UserState } from '@/lib/game/userState'
import { AuthModal } from '@/components/auth/AuthModal'
import { ArcadeDialog } from './ArcadePanel'
import { ProUpgradeDialog } from './ProUpgradeDialog'

function formatCurrency(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(1)}B`
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`
  return `${sign}$${abs.toFixed(0)}`
}

const THEMES = [
  ['arcade', 'Pixel Arcade'],
  ['modern3', 'Modern'],
  ['bloomberg', 'Bloomberg'],
  ['modern3list', 'List View'],
] as const

const TABS = ['Play', 'Career', 'Account'] as const

export function SettingsPanel() {
  const showSettings = useGame(state => state.showSettings)
  if (!showSettings) return null
  return <SettingsDialog />
}

function SettingsDialog() {
  const {
    setShowSettings,
    userTier,
    selectedDuration,
    setSelectedDuration,
    selectedTheme,
    setSelectedTheme,
    showPortfolioBeforeAdvance,
    setShowPortfolioBeforeAdvance,
  } = useGame(useShallow(state => ({
    setShowSettings: state.setShowSettings,
    userTier: state.userTier,
    selectedDuration: state.selectedDuration,
    setSelectedDuration: state.setSelectedDuration,
    selectedTheme: state.selectedTheme,
    setSelectedTheme: state.setSelectedTheme,
    showPortfolioBeforeAdvance: state.showPortfolioBeforeAdvance,
    setShowPortfolioBeforeAdvance: state.setShowPortfolioBeforeAdvance,
  })))
  const { user, profile, signOut, loading: authLoading, updateSettings } = useAuth()
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const [tab, setTab] = useState<typeof TABS[number]>('Play')
  const [userStats, setUserStats] = useState<UserState | null>(null)
  const [authReason, setAuthReason] = useState<'login' | 'upgrade' | null>(null)
  const [showUpgrade, setShowUpgrade] = useState(false)

  useEffect(() => {
    setTab('Play')
    setUserStats(loadUserState())
  }, [])

  const handleDurationChange = (duration: 30 | 45 | 60) => {
    if (duration > 30 && userTier !== 'pro') {
      setShowUpgrade(true)
      return
    }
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

  const useServerStats = Boolean(user && profile)
  const gamesPlayed = useServerStats ? (profile?.total_games_played ?? 0) : (userStats?.totalGamesPlayed ?? 0)
  const bestNetWorth = useServerStats ? (profile?.best_net_worth ?? 0) : (userStats?.bestNetWorth ?? 0)
  const totalProfit = useServerStats ? (profile?.total_earnings ?? 0) : (userStats?.totalEarnings ?? 0)
  const winCount = useServerStats ? (profile?.win_count ?? 0) : (userStats?.winCount ?? 0)
  const winRate = gamesPlayed > 0 ? Math.round((winCount / gamesPlayed) * 100) : 0
  const winStreak = useServerStats ? (profile?.win_streak ?? 0) : (userStats?.winStreak ?? 0)
  const gameHistory = userStats?.gameHistory ?? []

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
                  <button
                    key={days}
                    aria-pressed={selectedDuration === days}
                    onClick={() => handleDurationChange(days)}
                  >
                    {days} days
                    <small>
                      {['Standard', 'Extended', 'Marathon'][i]}
                      {days > 30 && userTier !== 'pro' ? ' · Pro' : ''}
                    </small>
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
            <button className="arcade-key" onClick={() => setShowSettings(false)}>Done</button>
          </div>
        )}
        {tab === 'Account' && (
          <div className="menu-stack">
            {authLoading ? (
              <p className="menu-empty">Loading account…</p>
            ) : user ? (
              <>
                <p className="menu-lead"><strong>{profile?.username} · {userTier === 'pro' ? 'Pro' : 'Free'}</strong><br />{user.email}</p>
                <button className="arcade-frame menu-secondary" onClick={() => signOut()}>Sign out</button>
              </>
            ) : (
              <>
                <p className="menu-lead">Sign in to sync your stats across devices, join rooms and appear on the leaderboards.</p>
                <button className="arcade-key" onClick={() => setAuthReason('login')}>Sign in / Sign up</button>
              </>
            )}
            <button className={user || authLoading ? 'arcade-key' : 'arcade-frame menu-secondary'} onClick={() => setShowSettings(false)}>Done</button>
          </div>
        )}
      </ArcadeDialog>
      {showUpgrade && (
        <ProUpgradeDialog
          isOpen={showUpgrade}
          onClose={() => setShowUpgrade(false)}
          onCheckout={user ? checkout : () => {
            setShowUpgrade(false)
            setAuthReason('upgrade')
          }}
          requiresLogin={!user}
          isWin={false}
          loading={checkoutLoading}
          error={checkoutError}
        />
      )}
      <AuthModal
        isOpen={!!authReason}
        onClose={() => setAuthReason(null)}
        onVerified={authReason === 'upgrade' ? checkout : undefined}
      />
    </>
  )
}
