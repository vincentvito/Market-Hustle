'use client'

import { useState } from 'react'
import { useGame } from '@/hooks/useGame'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { AuthModal } from '@/components/auth/AuthModal'
import { ArcadeDialog } from './ArcadePanel'
import { GUEST_TOTAL_LIMIT, REGISTERED_FREE_DAILY_LIMIT } from '@/lib/game/userState'

export function AnonymousLimitModal() {
  const showAnonymousLimitModal = useGame(state => state.showAnonymousLimitModal)
  if (!showAnonymousLimitModal) return null
  return <AnonymousLimitDialog />
}

function AnonymousLimitDialog() {
  const setShowAnonymousLimitModal = useGame(state => state.setShowAnonymousLimitModal)
  const { checkout, loading: checkoutLoading } = useStripeCheckout()
  const [authReason, setAuthReason] = useState<'register' | 'upgrade' | null>(null)

  return (
    <>
      <ArcadeDialog art="limit" title="Free games used" onClose={() => setShowAnonymousLimitModal(false)}>
        <div className="menu-stack">
          <p className="menu-lead">You’ve played all {GUEST_TOTAL_LIMIT} guest games. Sign up to play <strong>{REGISTERED_FREE_DAILY_LIMIT} free game per day</strong>, save your stats and compete on the leaderboards.</p>
          <button className="arcade-key" onClick={() => setAuthReason('register')}>Sign up free</button>
          <p className="menu-lead">Pro unlocks unlimited games, 45 and 60-day challenges, short selling and leverage.</p>
          <button className="arcade-frame menu-secondary" onClick={() => setAuthReason('upgrade')} disabled={checkoutLoading}>
            Go Pro · $17.99 once
          </button>
          <button className="menu-link" onClick={() => setShowAnonymousLimitModal(false)}>Back to menu</button>
        </div>
      </ArcadeDialog>
      <AuthModal isOpen={!!authReason} onClose={() => setAuthReason(null)} onVerified={() => {
        setShowAnonymousLimitModal(false)
        if (authReason === 'upgrade') checkout()
      }} />
    </>
  )
}
