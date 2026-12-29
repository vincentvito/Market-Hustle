'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useGame } from '@/hooks/useGame'
import { useAuth } from '@/contexts/AuthContext'
import { generateLeaderboard, type LeaderboardEntry } from '@/lib/game/leaderboard'
import { loadUserState, resetDailyGamesIfNewDay, saveUserState } from '@/lib/game/persistence'
import { isDev } from '@/lib/env'
import { Skeleton } from '@/components/ui/Skeleton'
import { isIntroSeen } from './IntroScreen'
import { AuthModal } from '@/components/auth/AuthModal'
import { HowToPlayModal } from '../ui/HowToPlayModal'
import { ProUpgradeDialog } from '../ui/ProUpgradeDialog'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { getActiveRoom } from '@/hooks/useRoom'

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
  initialLeaderboards?: {
    daily: LeaderboardEntry[]
    allTime: LeaderboardEntry[]
    worst: LeaderboardEntry[]
  }
}

type ActiveSection = 'rooms' | 'leaderboards' | null
type LeaderboardTab = 'daily' | 'allTime' | 'worst'

export function TitleScreen({ initialLeaderboards }: TitleScreenProps) {
  const setScreen = useGame(state => state.setScreen)
  const startGame = useGame(state => state.startGame)
  const setShowSettings = useGame(state => state.setShowSettings)
  const initializeFromStorage = useGame(state => state.initializeFromStorage)
  const username = useGame(state => state.username)
  const setUsername = useGame(state => state.setUsername)
  const setSelectedDuration = useGame(state => state.setSelectedDuration)
  const { user, updateSettings } = useAuth()
  const router = useRouter()

  const [dailyLeaderboard, setDailyLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.daily ?? [])
  const [allTimeLeaderboard, setAllTimeLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.allTime ?? [])
  const [worstLeaderboard, setWorstLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboards?.worst ?? [])
  const [leaderboardDuration, setLeaderboardDuration] = useState<30 | 45 | 60>(30)
  const [showAuthForRoom, setShowAuthForRoom] = useState(false)
  const [showHowToPlay, setShowHowToPlay] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)
  const { checkout, loading: checkoutLoading } = useStripeCheckout()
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

  useEffect(() => {
    if (!activeSection) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSection(null)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [activeSection])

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

        {activeSection ? (
          <button className="arcade-back" onClick={() => setActiveSection(null)}>
            ← MAIN MENU
          </button>
        ) : (
          <nav aria-label="Main menu" className="arcade-menu">
            <button onClick={() => isIntroSeen() ? startGame() : setScreen('intro')}>PLAY</button>
            <button onClick={() => setActiveSection('rooms')}>ROOMS</button>
            <button onClick={() => setActiveSection('leaderboards')}>LEADERBOARDS</button>
            <button onClick={() => setShowHowToPlay(true)}>HOW TO PLAY</button>
            {userTier !== 'pro' && (
              <button onClick={() => user ? setShowUpgrade(true) : setShowAuthForRoom(true)}>UPGRADE</button>
            )}
            <button onClick={() => setShowSettings(true)}>SETTINGS</button>
          </nav>
        )}

        {activeSection === 'rooms' && (
          <div role="region" aria-label="Rooms" className="w-full max-w-[280px] mb-6 border border-white/20 p-4 space-y-3 bg-black/40 backdrop-blur-sm">
            {!!username ? (
              <>
                {getActiveRoom() && (
                  <button
                    onClick={() => router.push(`/room/${getActiveRoom()!.roomId}`)}
                    className="w-full py-2.5 font-mono text-xs tracking-wider transition-colors border cursor-pointer bg-mh-accent-blue/10 text-mh-accent-blue border-mh-accent-blue/40 hover:bg-mh-accent-blue/20 hover:border-mh-accent-blue/60"
                  >
                    CONTINUE ROOM
                  </button>
                )}
                <button
                  onClick={user ? () => router.push('/room/create') : () => setShowAuthForRoom(true)}
                  className={`w-full py-2.5 font-mono text-xs tracking-wider transition-colors bg-transparent border cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white
                    ${user
                      ? 'text-white/80 border-white/30 hover:border-white hover:text-white'
                      : 'text-white/50 border-white/20 hover:border-white/40 hover:text-white/70'
                    }`}
                >
                  CREATE ROOM
                </button>
                <button
                  onClick={user ? () => router.push('/room/join') : () => setShowAuthForRoom(true)}
                  className={`w-full py-2.5 font-mono text-xs tracking-wider transition-colors bg-transparent border cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white
                    ${user
                      ? 'text-white/80 border-white/30 hover:border-white hover:text-white'
                      : 'text-white/50 border-white/20 hover:border-white/40 hover:text-white/70'
                    }`}
                >
                  JOIN ROOM
                </button>
                {!user && (
                  <p className="text-white/50 text-[10px] font-mono text-center !mt-1 !mb-0">
                    SIGN IN TO PLAY WITH FRIENDS
                  </p>
                )}
              </>
            ) : (
              <p className="text-white/60 text-xs font-mono text-center py-2 m-0">
                Set a username first to create or join rooms.
              </p>
            )}
          </div>
        )}

        {activeSection === 'leaderboards' && (
          <div role="region" aria-label="Leaderboards" className="w-full max-w-[320px] mb-6 border border-white/20 p-4 bg-black/40 backdrop-blur-sm">
            <div className="flex justify-center gap-2 mb-3" role="group" aria-label="Game duration">
              {([30, 45, 60] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setLeaderboardDuration(d)
                    setSelectedDuration(d)
                    if (user) updateSettings({ duration: d })
                  }}
                  aria-pressed={leaderboardDuration === d}
                  className={`px-3 py-1 text-xs font-mono rounded-full border transition-colors cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white ${
                    leaderboardDuration === d
                      ? 'bg-white/20 text-white border-white/60'
                      : 'bg-transparent text-white/50 border-white/20 hover:text-white/80 hover:border-white/40'
                  }`}
                >
                  {d} days
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-1 mb-3" role="tablist" aria-label="Leaderboard type">
              {([
                { key: 'daily' as const, label: 'TODAY' },
                { key: 'allTime' as const, label: 'ALL-TIME' },
                { key: 'worst' as const, label: 'SHAME' },
              ]).map((tab) => (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={leaderboardTab === tab.key}
                  onClick={() => setLeaderboardTab(tab.key)}
                  className={`px-3 py-1.5 text-xs font-mono transition-colors bg-transparent border-none cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white
                    ${leaderboardTab === tab.key
                      ? 'text-white'
                      : 'text-white/50 hover:text-white/80'
                    }`}
                >
                  {leaderboardTab === tab.key ? `[ ${tab.label} ]` : tab.label}
                </button>
              ))}
            </div>

            <div className="border border-white/15 rounded-lg overflow-hidden">
              {leaderboardTab === 'allTime' && showAllTimeSkeleton ? (
                <LeaderboardSkeleton rows={5} />
              ) : currentLeaderboard.length === 0 ? (
                <div className="px-3 py-4 text-sm text-white/50 text-center">
                  {leaderboardTab === 'daily'
                    ? 'No games played today yet. Be the first!'
                    : 'No entries yet.'}
                </div>
              ) : (
                currentLeaderboard.map((entry, index) => (
                  <div
                    key={index}
                    className={`flex items-center px-3 py-2 text-sm ${
                      index < 3 ? 'bg-white/5' : index % 2 === 1 ? 'bg-white/[0.02]' : ''
                    }`}
                  >
                    <span className={`w-10 ${index < 3 ? 'text-white font-bold' : 'text-white/50'}`}>
                      #{index + 1}
                    </span>
                    <span className="flex-1 text-white/80 truncate text-left">
                      {entry.username}
                    </span>
                    <span className={`font-mono text-right ${
                      leaderboardTab === 'worst'
                        ? 'text-red-400'
                        : entry.score >= 1_000_000_000 ? 'text-green-400'
                        : entry.score >= 1_000_000 ? 'text-white'
                        : 'text-white/80'
                    }`}>
                      {formatScore(entry.score)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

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
          {!user && (
            <button
              onClick={() => setShowAuthForRoom(true)}
              className="arcade-signin"
            >
              SIGN IN
            </button>
          )}
        </div>
      </div>

      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      <AuthModal
        isOpen={showAuthForRoom}
        onClose={() => setShowAuthForRoom(false)}
      />
    </div>
    {showUpgrade && (
      <ProUpgradeDialog
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        onCheckout={checkout}
        isWin={false}
        loading={checkoutLoading}
      />
    )}
    </>
  )
}
