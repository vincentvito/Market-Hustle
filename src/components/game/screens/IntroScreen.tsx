'use client'

import { useState, useEffect, useCallback } from 'react'
import { useGame } from '@/hooks/useGame'
import type { GameDuration } from '@/lib/game/types'

const INTRO_SEEN_KEY = 'mh-intro-seen'
// The original text-only intro stored "1". Each new story gets its own completion marker.
const INTRO_VERSION = 'pixel-arcade-v1'

export function isIntroSeen(): boolean {
  try {
    return localStorage.getItem(INTRO_SEEN_KEY) === INTRO_VERSION
  } catch {
    return false
  }
}

const SCENES = [
  {
    place: 'Corner office',
    title: 'You were somebody once.',
    text: 'A corner office. A good salary. Respect.',
    image: 'A man looks out over the city skyline at sunset.',
  },
  {
    place: 'Going down',
    title: '“The AI does your job now.”',
    text: 'One meeting. One sentence. Gone.',
    image: 'He takes the elevator down with his belongings in a box.',
  },
  {
    place: 'Back home',
    title: 'Your daughter is only seven.',
    text: 'She doesn’t understand why Daddy cries at night.',
    image: 'He watches his daughter sleep, curled up with her toy rabbit.',
  },
  {
    place: 'The coffee shop',
    title: 'Nobody knows you got fired.',
    text: 'You spend your days in a café applying for jobs that don’t exist anymore.',
    image: 'He sits with his laptop by a rain-streaked café window.',
  },
  {
    place: 'Incoming call',
    title: 'Then Tommy called.',
    text: '“Bro. Day trading. Free money. I’m sending you a link.”',
    image: 'Tommy’s face lights up the phone on the table.',
  },
  {
    place: 'Day zero',
    title: 'You maxed out your card. $50K.',
    text: '',
    image: 'Credit card in hand, he looks at the market charts beside a photo of his daughter.',
  },
]

export function IntroScreen({ duration, onResume }: { duration?: GameDuration; onResume?: () => void }) {
  const startGame = useGame(state => state.startGame)
  const starting = useGame(state => state.startingGame)
  const setScreen = useGame(state => state.setScreen)
  const defaultDuration = useGame(state => state.selectedDuration)
  const [index, setIndex] = useState(0)
  const scene = SCENES[index]
  const last = index === SCENES.length - 1

  useEffect(() => {
    for (const src of ['/arcade/after.webp', '/arcade/sprites.webp', '/arcade/news.webp']) {
      const img = new Image()
      img.src = src
    }
    void import('./GameScreen')
  }, [])

  const play = useCallback(() => {
    try { localStorage.setItem(INTRO_SEEN_KEY, INTRO_VERSION) } catch {}
    if (onResume) onResume()
    else startGame(duration)
  }, [startGame, duration, onResume])

  const back = useCallback(() => {
    if (index === 0) setScreen('title')
    else setIndex(index - 1)
  }, [index, setScreen])

  const next = useCallback(() => {
    if (last) play()
    else setIndex(index + 1)
  }, [index, last, play])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (starting || event.repeat || event.altKey || event.metaKey || document.querySelector('dialog[open]')) return
      if (event.key === 'Escape') setScreen('title')
      else if (event.key === 'ArrowLeft') back()
      else if (event.key === 'ArrowRight' && !last) next()
      else if ((event.key === 'Enter' || event.key === ' ') && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [back, last, next, setScreen, starting])

  return (
    <main className="arcade-intro">
      <article className="story">
        <header>
          <button className="menu-link" disabled={starting} onClick={() => setScreen('title')}>Menu</button>
          <span>PROLOGUE &nbsp; 0{index + 1} / 0{SCENES.length}</span>
          <button className="menu-link" onClick={play} disabled={last || starting}>Skip</button>
        </header>
        <div className="arcade-frame story-panel">
          <div className="story-window" onClick={last ? undefined : next} data-last={last}>
            <div
              key={index}
              className="story-art"
              role="img"
              aria-label={scene.image}
              style={{
                backgroundImage: index < 3 ? 'url(/arcade/before.webp)' : 'url(/arcade/after.webp)',
                backgroundPosition: `center ${(index % 3) * 50}%`,
              }}
            />
          </div>
          <div className="story-progress" aria-hidden="true">
            {SCENES.map((item, i) => <span key={item.place} data-lit={i <= index} />)}
          </div>
          <section aria-live="polite" aria-atomic="true">
            <div key={index} className="story-caption">
              <span>{scene.place}</span>
              <h1>{scene.title}</h1>
              <p>{last ? `You have ${duration ?? defaultDuration} days to pay it back. Do it for your daughter.` : scene.text}</p>
            </div>
          </section>
          <footer>
            {index > 0 && <button className="arcade-frame menu-secondary" onClick={back}>Back</button>}
            <button className="arcade-key" disabled={starting} onClick={next}>
              {starting ? 'STARTING…' : !last ? 'NEXT ▸' : onResume ? 'RESUME' : 'START TRADING'}
            </button>
          </footer>
        </div>
      </article>
    </main>
  )
}
