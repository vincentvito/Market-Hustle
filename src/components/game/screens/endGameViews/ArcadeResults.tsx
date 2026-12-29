'use client'

import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { formatCompact } from '@/lib/utils/formatMoney'
import { InlineUsernameInput } from './InlineUsernameInput'
import type { EndGameProps } from './types'

type ResultsProps = EndGameProps & { tier: 'guest' | 'free' | 'pro' }

const captions = { win: 'Victory', draw: 'Even', loss: 'Game over' }

export function ArcadeResults({
  tier, outcome, message, netWorth, profitPercent, daysSurvived, gameDuration,
  gamesRemaining, canPlayAgain, onPlayAgain, onMenu, onOpenAuth, onUpgrade,
  leaderboardRank: rank, leaderboardLoading, lossBreakdown, roomStandings, onBackToRoom, roomCode,
}: ResultsProps) {
  const scoreRef = useRef<HTMLDivElement>(null)
  const [sharing, setSharing] = useState(false)
  const [shareError, setShareError] = useState(false)
  const score = netWorth.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 })
  const guest = tier === 'guest'

  async function share() {
    if (!scoreRef.current || sharing) return
    setSharing(true)
    setShareError(false)
    try {
      const dataUrl = await toPng(scoreRef.current, { pixelRatio: 2 })
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File([blob], 'market-hustle-results.png', { type: 'image/png' })
      const text = `Market Hustle · ${message.title}\n${score} after ${daysSurvived}/${gameDuration} days\nCan you beat my score? https://markethustle.game`
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text })
      } else {
        const link = document.createElement('a')
        link.href = dataUrl
        link.download = file.name
        link.click()
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setShareError(true)
    } finally {
      setSharing(false)
    }
  }

  return (
    <main className="game-result arcade-ending" data-outcome={outcome}>
      <article className="arcade-frame result-card">
        <div className="result-score" ref={scoreRef}>
          <div className="result-art" role="img" aria-label={{
            win: 'You hug your daughter as the sun comes up over the city.',
            loss: 'Red charts fill the screens in your garage.',
            draw: 'You look out at the sunrise with a cup of coffee.',
          }[outcome]}><span /></div>
          <div className="result-caption">
            <div className="result-kicker">Market Hustle &nbsp; / &nbsp; {captions[outcome]}</div>
            <h1>{message.title}</h1>
            <p>{message.flavor}</p>
          </div>
          <dl>
            <div>
              <dt>Final net worth</dt>
              <dd data-long={score.length > 13} data-sign={Math.sign(netWorth)}>{score}</dd>
            </div>
            <div><dt>Days survived</dt><dd>{daysSurvived} / {gameDuration}</dd></div>
            <div><dt>Return</dt><dd data-sign={Math.sign(profitPercent)}>{profitPercent > 0 ? '+' : ''}{profitPercent.toFixed(1)}%</dd></div>
          </dl>
          {leaderboardLoading ? <p className="menu-muted" role="status">Checking your rank…</p> : rank && (
            <p className="menu-muted"><strong>#{rank.dailyRank}</strong> of {rank.dailyTotal} today &nbsp; · &nbsp; <strong>#{rank.allTimeRank}</strong> of {rank.allTimeTotal} all-time</p>
          )}
        </div>

        <div className="result-controls">
          {lossBreakdown && (
            <details>
              <summary className="menu-link cursor-pointer">Position losses</summary>
              <ul className="menu-rows menu-scores">
                {[...lossBreakdown.leveragedLosses, ...lossBreakdown.shortLosses].map((loss, i) => (
                  <li key={i}>{loss.name} · {loss.leverage ? `${loss.leverage}×` : 'Short'}<output data-loss>{formatCompact(loss.pl)}</output></li>
                ))}
                <li>Cash remaining<output>{formatCompact(lossBreakdown.cashRemaining)}</output></li>
              </ul>
            </details>
          )}
          {roomCode ? roomStandings : <InlineUsernameInput />}
          {onBackToRoom ? (
            <button className="arcade-key" onClick={onBackToRoom}>Back to room · {roomCode}</button>
          ) : (
            <>
              {Number.isFinite(gamesRemaining) && (
                <p className="menu-muted">
                  {gamesRemaining} {guest ? 'guest' : 'free'} {gamesRemaining === 1 ? 'game' : 'games'} left{guest ? '' : ' today'}
                </p>
              )}
              {canPlayAgain && (
                <button className="arcade-key" onClick={onPlayAgain}>{guest ? 'Play as guest' : 'Play again'}</button>
              )}
              {tier !== 'pro' && (
                <button
                  className={canPlayAgain ? 'arcade-frame menu-secondary' : 'arcade-key'}
                  onClick={guest ? onOpenAuth : onUpgrade}
                >
                  {guest ? 'Register free' : 'Upgrade to Pro'}
                </button>
              )}
            </>
          )}
          <footer>
            <button className="menu-link" onClick={onMenu}>Menu</button>
            {!guest && <button className="menu-link" onClick={share} disabled={sharing}>{sharing ? 'Capturing…' : 'Share results'}</button>}
          </footer>
          {shareError && <p className="menu-error" role="alert">Couldn’t save your score image. Try again.</p>}
        </div>
      </article>
    </main>
  )
}
