'use client'

import { useEffect, useRef, useState } from 'react'
import { toCanvas } from 'html-to-image'
import { formatCompact } from '@/lib/utils/formatMoney'
import { InlineUsernameInput } from './InlineUsernameInput'
import type { EndGameProps } from './types'

type ResultsProps = EndGameProps & { tier: 'guest' | 'free' | 'pro' }

const captions = { win: 'Victory', draw: 'Even', loss: 'Game over' }
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 })

interface PreparedCard {
  dataUrl: string
  blob: Blob
}

async function captureScorecard(card: HTMLElement): Promise<PreparedCard> {
  // WebKit can paint the text before decoding the scene on the first export.
  // A solid row through the middle of the artwork means it hasn't painted yet.
  const scene = card.querySelector('.result-art')
  if (!scene) throw new Error('Missing ending scene')
  const pixelRatio = 2
  const y = Math.floor(scene.clientHeight * pixelRatio / 2)
  for (let attempt = 0; attempt < 3; attempt++) {
    const canvas = await toCanvas(card, { pixelRatio })
    const row = canvas.getContext('2d')!.getImageData(0, y, canvas.width, 1).data
    if (row.some((channel, i) => channel !== row[i % 4])) {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => b ? resolve(b) : reject(new Error('toBlob failed')), 'image/png')
      })
      return { dataUrl: canvas.toDataURL('image/png'), blob }
    }
  }
  throw new Error('Ending scene did not render')
}

export function ArcadeResults({
  tier, outcome, message, startingCash, netWorth, profitPercent, daysSurvived, gameDuration,
  gamesRemaining, canPlayAgain, onPlayAgain, onMenu, onOpenAuth, onUpgrade,
  leaderboardRank: rank, leaderboardLoading, lossBreakdown, roomStandings, onBackToRoom, roomCode,
}: ResultsProps) {
  const scoreRef = useRef<HTMLDivElement>(null)
  const preparedRef = useRef<{ key: string; promise: Promise<PreparedCard> } | null>(null)
  const [sharing, setSharing] = useState(false)
  const [shareError, setShareError] = useState(false)
  const score = dollars.format(netWorth)
  const percent = `${profitPercent > 0 ? '+' : ''}${profitPercent.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
  const guest = tier === 'guest'
  const cardKey = `${outcome}:${netWorth}:${daysSurvived}:${rank?.allTimeRank ?? ''}:${rank?.dailyRank ?? ''}`

  useEffect(() => {
    const card = scoreRef.current
    if (!card || leaderboardLoading) return
    let cancelled = false
    const img = new Image()
    img.src = '/arcade/ending.webp?v=2'
    const run = async () => {
      try { await img.decode() } catch { /* fall through */ }
      if (cancelled || !scoreRef.current) return
      return captureScorecard(scoreRef.current)
    }
    const timer = setTimeout(() => {
      if (cancelled) return
      const promise = run().then((res) => {
        if (!res) throw new Error('Cancelled')
        return res
      })
      preparedRef.current = { key: cardKey, promise }
      promise.catch(() => {
        if (preparedRef.current?.key === cardKey) preparedRef.current = null
      })
    }, 150)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [cardKey, leaderboardLoading])

  async function share() {
    if (!scoreRef.current || sharing) return
    setSharing(true)
    setShareError(false)
    try {
      const prepared = preparedRef.current?.key === cardKey
        ? await preparedRef.current.promise
        : await captureScorecard(scoreRef.current)
      const filename = 'market-hustle-results.png'
      if (navigator.share && navigator.canShare) {
        const file = new File([prepared.blob], filename, { type: 'image/png' })
        const summary = outcome === 'loss' && netWorth < 0
          ? `I turned ${dollars.format(startingCash)} into ${score} in ${daysSurvived} ${daysSurvived === 1 ? 'day' : 'days'}. 📉\nThink you can do worse?`
          : `${score} after ${daysSurvived}/${gameDuration} days\nCan you beat my score?`
        const text = `Market Hustle · ${message.title}\n${summary} https://markethustle.game`
        if (navigator.canShare({ files: [file], text })) {
          try {
            await navigator.share({ files: [file], text })
            return
          } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') return
            // Some browsers lose user activation while the score image renders.
          }
        }
      }
      const link = document.createElement('a')
      link.href = prepared.dataUrl
      link.download = filename
      link.click()
    } catch {
      setShareError(true)
    } finally {
      setSharing(false)
    }
  }

  return (
    <main className="game-result arcade-ending" data-outcome={outcome}>
      <article className="arcade-frame result-card">
        <div className="result-score" ref={scoreRef}>
          <div className="result-art" role="img" aria-label={{
            win: 'You grin and fan out your winnings beside a rising green chart.',
            loss: 'Red charts fill the screens in your garage.',
            draw: 'You look out at the sunrise with a cup of coffee.',
          }[outcome]}><span /></div>
          <div className="result-caption">
            <div className="result-kicker">MarketHustle.game &nbsp; / &nbsp; {captions[outcome]}</div>
            <h1>{message.title}</h1>
            <p>{message.flavor}</p>
          </div>
          <dl>
            <div>
              <dt>Final net worth</dt>
              <dd data-long={score.length > 13} data-sign={Math.sign(netWorth)}>{score}</dd>
            </div>
            <div><dt>Days survived</dt><dd>{daysSurvived} / {gameDuration}</dd></div>
            <div><dt>Return</dt><dd data-sign={Math.sign(profitPercent)} data-long-return={percent.length > 10}>{percent}</dd></div>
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
                <button className="arcade-key" aria-haspopup={tier === 'pro' ? 'dialog' : undefined} onClick={onPlayAgain}>
                  {guest ? 'Play as guest' : 'Play again'}
                </button>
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
            <button className="menu-link" onClick={share} disabled={sharing}>{sharing ? 'Capturing…' : 'Share results'}</button>
          </footer>
          {shareError && <p className="menu-error" role="alert">Couldn’t save your score image. Try again.</p>}
        </div>
      </article>
    </main>
  )
}
