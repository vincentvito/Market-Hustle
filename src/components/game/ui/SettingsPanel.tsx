'use client'

import { useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useGame } from '@/hooks/useGame'
import { useRoom } from '@/hooks/useRoom'
import { useAuth } from '@/contexts/AuthContext'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { loadUserState } from '@/lib/game/persistence'
import { AuthModal } from '@/components/auth/AuthModal'
import { ArcadeDialog } from './ArcadePanel'
import { GameLengthOptions } from './GameLengthDialog'
import { HowToPlayModal } from './HowToPlayModal'
import { ProUpgradeDialog } from './ProUpgradeDialog'

function formatCurrency(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(1)}B`
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`
  return `${sign}$${abs.toFixed(0)}`
}

const MENU_TABS = ['Play', 'Career', 'Account'] as const
const GAME_TABS = ['Game', 'Options', 'Career'] as const

interface SettingsProps {
  inGame: boolean
  onSave: () => boolean
  saveFailed: boolean
}

function GameControls({ onSave, saveFailed, onHelp }: Omit<SettingsProps, 'inGame'> & { onHelp: () => void }) {
  const day = useGame(state => state.day)
  const duration = useGame(state => state.gameDuration)
  const setShowSettings = useGame(state => state.setShowSettings)
  const roomId = useRoom(state => state.roomId)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [saved, setSaved] = useState(false)

  function mainMenu() {
    if (roomId) {
      setConfirmLeave(true)
    } else if (onSave()) {
      useGame.setState({ showSettings: false, screen: 'title' })
    }
  }

  return (
    <div className="menu-stack settings-game">
      <div className="settings-progress">
        <span className="menu-label">Day {day} of {duration}</span>
        {roomId ? <p>Room games can’t be saved.</p> : (
          <p role="status" className={saveFailed ? 'menu-error' : saved ? 'text-mh-profit-green' : undefined}>
            {saveFailed ? 'Couldn’t save. Keep this tab open and try again.'
              : saved ? 'Game saved in this browser.' : 'Autosaves in this browser.'}
          </p>
        )}
      </div>
      <button className="arcade-key" onClick={() => setShowSettings(false)}>Resume game</button>
      <div className="settings-row">
        {!roomId && <button className="arcade-frame menu-secondary" onClick={() => setSaved(onSave())}>Save game</button>}
        <button className="arcade-frame menu-secondary" onClick={mainMenu} aria-haspopup={roomId ? 'dialog' : undefined}>Main menu</button>
      </div>
      <div className="settings-row settings-guides">
        <button className="menu-link" aria-haspopup="dialog" onClick={onHelp}>How to play</button>
        <button className="menu-link" onClick={() => useGame.setState({ showSettings: false, showTutorial: true })}>Replay tutorial</button>
      </div>
      {confirmLeave && (
        <ArcadeDialog title="Leave room?" art="rooms" onClose={() => setConfirmLeave(false)}>
          <div className="menu-stack">
            <p className="menu-lead">Returning to the main menu ends this room game. You won’t be able to resume it.</p>
            <button className="arcade-key" onClick={() => setConfirmLeave(false)}>Keep playing</button>
            <button className="arcade-frame menu-secondary" onClick={() => {
              useGame.setState({ showSettings: false, screen: 'title' })
              void useRoom.getState().leaveRoom()
            }}>Leave room</button>
          </div>
        </ArcadeDialog>
      )}
    </div>
  )
}

function Preference({ label, description, checked, onChange }: {
  label: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <button className="menu-recap" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}>
      <span><span className="menu-label">{label}</span><span className="settings-description">{description}</span></span>
      <span aria-hidden="true">{checked ? 'ON' : 'OFF'}</span>
    </button>
  )
}

export function SettingsPanel({ inGame, onSave, saveFailed }: SettingsProps) {
  const {
    setShowSettings,
    userTier,
    selectedDuration,
    setSelectedDuration,
    showPortfolioBeforeAdvance,
    setShowPortfolioBeforeAdvance,
    reduceMotion,
    showScanlines,
    setDisplayPreference,
  } = useGame(useShallow(state => ({
    setShowSettings: state.setShowSettings,
    userTier: state.userTier,
    selectedDuration: state.selectedDuration,
    setSelectedDuration: state.setSelectedDuration,
    showPortfolioBeforeAdvance: state.showPortfolioBeforeAdvance,
    setShowPortfolioBeforeAdvance: state.setShowPortfolioBeforeAdvance,
    reduceMotion: state.reduceMotion,
    showScanlines: state.showScanlines,
    setDisplayPreference: state.setDisplayPreference,
  })))
  const { user, profile, signOut, loading: authLoading, updateSettings } = useAuth()
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const tabs = inGame ? GAME_TABS : MENU_TABS
  const [tab, setTab] = useState<typeof tabs[number]>(tabs[0])
  const [userStats] = useState(loadUserState)
  const [showHelp, setShowHelp] = useState(false)
  const [authReason, setAuthReason] = useState<'login' | 'upgrade' | null>(null)
  const [showUpgrade, setShowUpgrade] = useState(false)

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
      <ArcadeDialog title="Settings" art="settings" className="settings-panel" onClose={() => setShowSettings(false)}>
        <div className="menu-options menu-tabs" role="group" aria-label="Settings section">
          {tabs.map(name => (
            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>
          ))}
        </div>
        {tab === 'Game' && <GameControls onSave={onSave} saveFailed={saveFailed} onHelp={() => setShowHelp(true)} />}
        {(tab === 'Play' || tab === 'Options') && (
          <div className="menu-stack settings-options">
            {!inGame && (
              <fieldset>
                <legend className="menu-label">Default game length</legend>
                <GameLengthOptions value={selectedDuration} onChange={handleDurationChange} showProLabels={userTier !== 'pro'} />
              </fieldset>
            )}
            <Preference label="Portfolio recap" description="Review holdings before the next day."
              checked={showPortfolioBeforeAdvance} onChange={setShowPortfolioBeforeAdvance} />
            <Preference label="Reduce motion" description="Limit animated effects."
              checked={reduceMotion} onChange={value => setDisplayPreference('reduceMotion', value)} />
            <Preference label="Scanlines" description="Show faint horizontal lines."
              checked={showScanlines} onChange={value => setDisplayPreference('showScanlines', value)} />
            <div className="settings-row">
              {!inGame && <button className="arcade-frame menu-secondary" aria-haspopup="dialog" onClick={() => setShowHelp(true)}>How to play</button>}
              <button className="arcade-key" onClick={() => setShowSettings(false)}>{inGame ? 'Resume game' : 'Done'}</button>
            </div>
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
            <button className="arcade-key" onClick={() => setShowSettings(false)}>{inGame ? 'Resume game' : 'Done'}</button>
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
      {showHelp && <HowToPlayModal onClose={() => setShowHelp(false)} />}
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
