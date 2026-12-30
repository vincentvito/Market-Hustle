'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useGame } from '@/hooks/useGame'

export function InlineUsernameInput() {
  const { user, profile } = useAuth()
  const localName = useGame(state => state.username)
  const username = user ? profile?.username : localName
  const pending = useGame(state => state.pendingScore)
  const saving = useGame(state => state.savingScore)
  const error = useGame(state => state.scoreError)
  const savedName = useGame(state => state.savedScoreName)
  const submit = useGame(state => state.submitPendingScore)
  const setUsername = useGame(state => state.setUsername)
  const [editing, setEditing] = useState(false)
  const [input, setInput] = useState(username || '')
  const [validation, setValidation] = useState('')

  useEffect(() => {
    if (pending && username && !error) void submit(username, true)
  }, [pending, username, error, submit])

  if (!editing && (savedName || saving || (user && username))) {
    return (
      <div>
        <div className="result-player">
          <strong>{savedName || input || username}</strong>
          {error ? (
            <button type="button" className="menu-link" onClick={() => username && submit(username)}>Retry</button>
          ) : (
            <span className="menu-muted" role="status">{savedName ? 'Score saved' : 'Saving…'}</span>
          )}
          {savedName && !user && <button className="menu-link" onClick={() => setEditing(true)}>Edit</button>}
        </div>
        {error && <p className="menu-error" role="alert">{error}</p>}
      </div>
    )
  }

  return (
    <form className="result-name" onSubmit={event => {
      event.preventDefault()
      if (input.length < 3) {
        setValidation('Min 3 characters')
        return
      }
      setValidation('')
      if (savedName) {
        setUsername(input)
        setEditing(false)
      } else {
        void submit(input)
      }
    }}>
      <label className="menu-label" htmlFor="score-name">
        {savedName ? 'Name for your next game' : 'Enter a name for the leaderboard'}
      </label>
      <div>
        <input
          id="score-name"
          className="menu-input"
          value={input}
          onChange={event => {
            setValidation('')
            setInput(event.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))
          }}
          maxLength={15}
          placeholder="your_username"
          aria-label="Username"
          autoComplete="off"
          spellCheck={false}
        />
        <button className="arcade-frame menu-secondary" type="submit">Save</button>
      </div>
      {(validation || error) && <p className="menu-error" role="alert">{validation || error}</p>}
    </form>
  )
}
