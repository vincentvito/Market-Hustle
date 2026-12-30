'use client'

import { useEffect } from 'react'
import { ArcadePage } from '@/components/game/ui/ArcadePanel'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Error already captured by Next.js error boundary
  }, [error])

  return (
    <ArcadePage art="investigation" title="Something went wrong">
      <div className="menu-stack">
        <p className="menu-lead">An unexpected error interrupted the market.</p>
        <button className="arcade-key" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </ArcadePage>
  )
}
