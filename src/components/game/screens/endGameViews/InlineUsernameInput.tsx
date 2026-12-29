'use client'

import { useState } from 'react'
import { useGame } from '@/hooks/useGame'

export function InlineUsernameInput() {
  const username = useGame((state) => state.username)
  const setUsername = useGame((state) => state.setUsername)
  const pendingScore = useGame((state) => state.pendingScore)
  const [input, setInput] = useState(username || '')
  const [error, setError] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(!username)

  const handleSubmit = () => {
    const value = input.trim().toLowerCase()
    if (value.length < 3) { setError('Min 3 characters'); return }
    if (value.length > 15) { setError('Max 15 characters'); return }
    if (!/^[a-z0-9_]+$/.test(value)) { setError('Only letters, numbers, underscores'); return }
    setError(null)
    setIsEditing(false)

    // Submit pending score BEFORE setting username (so the rank fetch waits for it)
    if (pendingScore) {
      const scoreData = pendingScore
      useGame.setState({ pendingScore: null })
      fetch('/api/profile/record-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: value,
          finalNetWorth: scoreData.finalNetWorth,
          gameData: scoreData.gameData,
        }),
      })
        .then(() => {
          // Set username AFTER score is saved — this triggers the rank fetch in EndGameCoordinator
          setUsername(value)
        })
        .catch(() => {
          // Still set username even if score fails
          setUsername(value)
        })
    } else {
      setUsername(value)
    }
  }

  if (!isEditing && username) {
    return (
      <div className="result-player">
        <strong>{username}</strong>
        <button className="menu-link" onClick={() => setIsEditing(true)}>Edit</button>
      </div>
    )
  }

  return (
    <form className="result-name" onSubmit={event => {
      event.preventDefault()
      handleSubmit()
    }}>
      <label className="menu-label" htmlFor="score-name">
        {username ? 'Change username' : 'Enter a name for the leaderboard'}
      </label>
      <div>
        <input
          id="score-name"
          className="menu-input"
          value={input}
          onChange={event => setInput(event.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
          maxLength={15}
          placeholder="your_username"
          aria-label="Username"
          autoComplete="off"
          spellCheck={false}
        />
        <button className="arcade-frame menu-secondary" type="submit">Save</button>
      </div>
      {error && <p className="menu-error" role="alert">{error}</p>}
    </form>
  )
}
