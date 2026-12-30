'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useGame } from '@/hooks/useGame'
import { useAuth } from '@/contexts/AuthContext'
import { generateLeaderboard, type LeaderboardEntry } from '@/lib/game/leaderboard'
import { loadUserState, resetDailyGamesIfNewDay, saveUserState } from '@/lib/game/persistence'
import { isDev } from '@/lib/env'
import { Skeleton } from '@/components/ui/Skeleton'
import { ArcadeDialog } from '../ui/ArcadePanel'
import { isIntroSeen } from './IntroScreen'
import { AuthModal } from '@/components/auth/AuthModal'
import { HowToPlayModal } from '../ui/HowToPlayModal'
import { ProUpgradeDialog } from '../ui/ProUpgradeDialog'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { getActiveRoom } from '@/hooks/useRoom'

const SHOW_ROOMS_IN_MAIN_MENU = false

function formatScore(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}

function LeaderboardSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center px-3 py-2 gap-2">
          <Skeleton className="w-8 h-4" />
          <Skeleton className="flex-1 h-4" />
          <Skeleton className="w-20 h-4" />
        </div>
      ))}
    </>
  )
}

interface TitleScreenProps {
  ready: boolean
  savedDay?: number
  onResume: () => void
  initialLeaderboards?: {
    daily: LeaderboardEntry[]
    allTime: LeaderboardEntry[]
    worst: LeaderboardEntry[]
  }
}

type ActiveSection = 'rooms' | 'leaderboards' | 'restart' | null
type LeaderboardTab = 'daily' | 'allTime' | 'worst'

export function TitleScreen({ initialLeaderboards, ready, savedDay, onResume }: TitleScreenProps) {
  const setScreen = useGame(state => state.setScreen)
  const startGame = useGame(state => state.startGame)
  const starting = useGame(state => state.startingGame)
  const setShowSettings = useGame(state => state.setShowSettings)
  const initializeFromStorage = useGame(state => state.initializeFromStorage)
  const localUsername = useGame(state => state.username)
  const setUsername = useGame(state => state.setUsername)
  const setSelectedDuration = useGame(state => state.setSelectedDuration)
  const { user, profile, updateSettings } = useAuth()
  const username = profile?.username || localUsername
  const router = useRouter()

  const [dailyLeaderboard, setDailyLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.daily ?? [])
  const [allTimeLeaderboard, setAllTimeLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.allTime ?? [])
  const [worstLeaderboard, setWorstLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.worst ?? [])
  const [leaderboardDuration, setLeaderboardDuration] = useState<30 | 45 | 60>(30)
  const [authReason, setAuthReason] = useState<'login' | 'upgrade' | null>(null)
  const [showHowToPlay, setShowHowToPlay] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const userTier = useGame(state => state.userTier)
  const hasInitialData = useRef(!!initialLeaderboards)

  const [activeSection, setActiveSection] = useState<ActiveSection>(null)
  const [leaderboardTab, setLeaderboardTab] = useState<LeaderboardTab>('allTime')

  useEffect(() => {
    // Reset daily counter if new day
    const userState = loadUserState()
    const updatedState = resetDailyGamesIfNewDay(userState)
    if (updatedState !== userState) {
      saveUserState(updatedState)
    }
    // Sync store with localStorage
    initializeFromStorage()
  }, [initializeFromStorage])

  // Skip on first mount if we have SSR data (already filtered by duration=30);
  // always fetch on subsequent mounts (returning from game) or when duration changes.
  const isFirstMount = useRef(true)

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false
      if (hasInitialData.current) return
    }

    let cancelled = false
    async function fetchLeaderboards() {
      try {
        const cacheBust = `&_t=${Date.now()}`
        const durationParam = `&duration=${leaderboardDuration}`
        const [dailyRes, allTimeRes, worstRes] = await Promise.all([
          fetch(`/api/leaderboard?period=daily${durationParam}${cacheBust}`, { cache: 'no-store' }),
          fetch(`/api/leaderboard?period=all${durationParam}${cacheBust}`, { cache: 'no-store' }),
          fetch(`/api/leaderboard?period=worst${durationParam}${cacheBust}`, { cache: 'no-store' }),
        ])
        const [daily, allTime, worst] = await Promise.all([dailyRes.json(), allTimeRes.json(), worstRes.json()])
        if (!cancelled) {
          setDailyLeaderboard(daily.entries ?? [])
          setAllTimeLeaderboard(
            allTime.entries?.length > 0 ? allTime.entries : generateLeaderboard(100)
          )
          setWorstLeaderboard(worst.entries ?? [])
        }
      } catch {
        if (!cancelled) {
          setDailyLeaderboard([])
          setAllTimeLeaderboard(generateLeaderboard(100))
        }
      }
    }
    fetchLeaderboards()
    return () => { cancelled = true }
  }, [leaderboardDuration])

  const showAllTimeSkeleton = allTimeLeaderboard.length === 0 && !hasInitialData.current

  const activeRoom = activeSection === 'rooms' && username ? getActiveRoom() : null

  const currentLeaderboard =
    leaderboardTab === 'daily' ? dailyLeaderboard
    : leaderboardTab === 'allTime' ? allTimeLeaderboard
    : worstLeaderboard

  return (
    <>
      <div className="arcade-title">
        <div className="arcade-launch">
          <header className="arcade-brand">
            <h1>
              <span>MARKET</span>
              <span>HUSTLE</span>
            </h1>
            <p>BUY LOW. SELL HIGH. DON&apos;T GO BROKE.</p>
          </header>

          <nav aria-label="Main menu" className="arcade-menu">
            <button disabled={!ready || starting} onClick={() => {
              if (savedDay) onResume()
              else if (isIntroSeen()) startGame()
              else setScreen('intro')
            }}>
              {starting ? 'STARTING…' : savedDay ? `RESUME · DAY ${savedDay}` : 'PLAY'}
            </button>
            {SHOW_ROOMS_IN_MAIN_MENU && (
              <button onClick={() => setActiveSection('rooms')}>ROOMS</button>
            )}
            <button onClick={() => setActiveSection('leaderboards')}>LEADERBOARDS</button>
            <button onClick={() => setShowHowToPlay(true)}>HOW TO PLAY</button>
            {userTier !== 'pro' && (
              <button disabled={!ready || starting} onClick={() => setShowUpgrade(true)}>UPGRADE</button>
            )}
            <button disabled={!ready || starting} onClick={() => setShowSettings(true)}>SETTINGS</button>
          </nav>

          <div className="arcade-account flex flex-col items-center gap-2 w-full max-w-[280px]">
            {!!username && (
              <div className="flex items-center justify-center gap-2">
                <span className="text-white/50 text-xs font-mono">Playing as</span>
                <span className="text-white text-xs font-bold font-mono">{username}</span>
                {isDev && (
                  <button
                    onClick={() => setUsername('')}
                    className="text-red-400/60 text-[10px] hover:text-red-400 transition-colors cursor-pointer bg-transparent border-none font-mono"
                  >
                    [reset]
                  </button>
                )}
              </div>
            )}
            <div className="flex items-center" data-saved-run={!!savedDay}>
              {savedDay && (
                <>
                  <button className="arcade-signin" disabled={starting} onClick={() => setActiveSection('restart')}>NEW GAME</button>
                  <span aria-hidden="true" className="text-teal-300">•</span>
                </>
              )}
              <button className="arcade-signin" disabled={!ready || starting} onClick={() => setScreen('intro')}>STORY</button>
              {!user && (
                <>
                  <span aria-hidden="true" className="text-teal-300">•</span>
                  <button className="arcade-signin" disabled={!ready || starting} onClick={() => setAuthReason('login')}>SIGN IN</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {activeSection === 'restart' && (
        <ArcadeDialog title="New game?" art="guide" onClose={() => setActiveSection(null)}>
          <div className="menu-stack">
            <p className="menu-lead">Starting a new game will replace your saved game on day {savedDay}.</p>
            <button className="arcade-key" onClick={() => setActiveSection(null)}>Keep saved game</button>
            <button className="arcade-frame menu-secondary" onClick={() => {
              setActiveSection(null)
              startGame()
            }}>Start new game</button>
          </div>
        </ArcadeDialog>
      )}

      {activeSection === 'rooms' && (
        <ArcadeDialog title="Rooms" art="rooms" onClose={() => setActiveSection(null)}>
          <div className="menu-stack">
            <p className="menu-lead">Trade against friends in the same market. Whoever finishes with the highest net worth wins.</p>
            {activeRoom && (
              <button className="arcade-key" onClick={() => router.push(`/room/${activeRoom.roomId}`)}>
                Continue room · {activeRoom.roomCode}
              </button>
            )}
            {user && username ? (
              <>
                <button className="arcade-key" onClick={() => router.push('/room/create')}>Create room</button>
                <button className="arcade-frame menu-secondary" onClick={() => router.push('/room/join')}>Join room</button>
              </>
            ) : user ? (
              <p className="menu-muted">Choose your username to create or join a room.</p>
            ) : (
              <button className="arcade-key" onClick={() => setAuthReason('login')}>Sign in to create or join</button>
            )}
          </div>
        </ArcadeDialog>
      )}

      {activeSection === 'leaderboards' && (
        <ArcadeDialog title="Leaderboards" art="scores" onClose={() => setActiveSection(null)}>
          <div className="menu-tabs menu-options" role="group" aria-label="Leaderboard type">
            {([['daily', 'Today'], ['allTime', 'All-time'], ['worst', 'Shame']] as const).map(([key, label]) => (
              <button key={key} aria-pressed={leaderboardTab === key} onClick={() => setLeaderboardTab(key)}>
                {label}
              </button>
            ))}
          </div>
          <div className="menu-options mb-3" role="group" aria-label="Game duration">
            {([30, 45, 60] as const).map(d => (
              <button
                key={d}
                onClick={() => {
                  setLeaderboardDuration(d)
                  setSelectedDuration(d)
                  if (user) updateSettings({ duration: d })
                }}
                aria-pressed={leaderboardDuration === d}
              >
                {d} days
              </button>
            ))}
          </div>
          {leaderboardTab === 'allTime' && showAllTimeSkeleton ? (
            <LeaderboardSkeleton />
          ) : currentLeaderboard.length === 0 ? (
            <p className="menu-empty">
              {leaderboardTab === 'daily' ? 'No games played today yet. Be the first!' : 'No entries yet.'}
            </p>
          ) : (
            <ol key={leaderboardTab + leaderboardDuration} className="menu-rows menu-scores" aria-label="Rankings">
              {currentLeaderboard.map((entry, index) => (
                <li key={index}>
                  <span>#{index + 1}</span>
                  <strong className="truncate">{entry.username}</strong>
                  <output data-loss={leaderboardTab === 'worst' || entry.score < 0 || undefined}>
                    {formatScore(entry.score)}
                  </output>
                </li>
              ))}
            </ol>
          )}
        </ArcadeDialog>
      )}

      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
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
      <AuthModal isOpen={!!authReason} onClose={() => setAuthReason(null)}
        onVerified={authReason === 'upgrade' ? checkout : undefined} />
    </>
  )
}
