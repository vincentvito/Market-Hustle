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
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const [showAuthModal, setShowAuthModal] = useState(false)

  return (
    <>
      <ArcadeDialog art="limit" title="Free games used" onClose={() => setShowAnonymousLimitModal(false)}>
        <div className="menu-stack">
          <p className="menu-lead">You’ve played all {GUEST_TOTAL_LIMIT} guest games. Sign up to play <strong>{REGISTERED_FREE_DAILY_LIMIT} free game per day</strong>, save your stats and compete on the leaderboards.</p>
          <button className="arcade-key" onClick={() => setShowAuthModal(true)}>Sign up free</button>
          <p className="menu-lead">Pro unlocks unlimited games, 45 and 60-day challenges, short selling and leverage.</p>
          <button className="arcade-frame menu-secondary" onClick={() => void checkout()} disabled={checkoutLoading}>
            {checkoutLoading ? 'Redirecting…' : 'Go Pro · $17.99 once'}
          </button>
          {checkoutError && <p className="menu-error" role="alert">{checkoutError}</p>}
          <button className="menu-link" onClick={() => setShowAnonymousLimitModal(false)}>Back to menu</button>
        </div>
      </ArcadeDialog>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onVerified={() => setShowAnonymousLimitModal(false)}
      />
    </>
  )
}
