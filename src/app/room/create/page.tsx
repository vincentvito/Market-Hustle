'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ArcadePage } from '@/components/game/ui/ArcadePanel'
import { useRoom } from '@/hooks/useRoom'

export default function RoomCreatePage() {
  const router = useRouter()
  const createRoom = useRoom(state => state.createRoom)
  const attempted = useRef(false)

  useEffect(() => {
    if (attempted.current) return
    attempted.current = true

    createRoom().then((result) => {
      if (result) {
        router.replace(`/room/${result.roomId}`)
      } else {
        router.replace('/')
      }
    })
  }, [createRoom, router])

  return (
    <ArcadePage art="rooms" title="Creating room">
      <p className="menu-lead" role="status">Getting your room code…</p>
    </ArcadePage>
  )
}
