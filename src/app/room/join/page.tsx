'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useRoom } from '@/hooks/useRoom'
import { useAuth } from '@/contexts/AuthContext'
import { AuthModal } from '@/components/auth/AuthModal'
import { ArcadePage } from '@/components/game/ui/ArcadePanel'

function normalizeCode(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
}

export default function RoomJoinPage() {
  const router = useRouter()
  const joinRoom = useRoom(state => state.joinRoom)
  const { user, loading } = useAuth()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [joining, setJoining] = useState(false)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    setCode(normalizeCode(new URLSearchParams(window.location.search).get('code') ?? ''))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      setShowAuth(true)
      return
    }
    if (code.length !== 6 || joining) return
    setJoining(true)
    setError('')

    const result = await joinRoom(code)
    if (result) {
      router.replace(`/room/${result.roomId}`)
    } else {
      setError('Room not found or no longer available')
      setJoining(false)
    }
  }

  return (
    <ArcadePage title="Join room" art="rooms" onClose={() => router.push('/')}>
      <form className="menu-stack" onSubmit={handleSubmit}>
        <label>
          <span className="menu-label">Room code</span>
          <input
            className="menu-input menu-code"
            value={code}
            onChange={event => {
              setCode(normalizeCode(event.target.value))
              setError('')
            }}
            placeholder="ABC123"
            spellCheck={false}
            autoComplete="off"
          />
        </label>
        {error && <p className="menu-error" role="alert">{error}</p>}
        <button className="arcade-key" type="submit" disabled={loading || joining || code.length !== 6}>
          {joining ? 'Joining…' : user ? 'Join room' : 'Sign in to join'}
        </button>
        <button type="button" className="menu-link" onClick={() => router.push('/')}>Back to menu</button>
      </form>
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </ArcadePage>
  )
}
