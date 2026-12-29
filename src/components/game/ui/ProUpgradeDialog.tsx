'use client'

import { ArcadeDialog } from './ArcadePanel'
import { AssetSprite } from './AssetSprite'

interface ProUpgradeDialogProps {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
  isWin: boolean
  loading?: boolean
  requiresLogin?: boolean
  error?: string | null
  limitMessage?: string
}

export function ProUpgradeDialog({
  isOpen, onClose, onCheckout, isWin, loading, requiresLogin, error, limitMessage,
}: ProUpgradeDialogProps) {
  if (!isOpen) return null

  return (
    <ArcadeDialog art={limitMessage ? 'limit' : 'pro'} title={limitMessage ? 'Daily limit reached' : 'Upgrade to Pro'} onClose={onClose}>
      <div className="menu-stack">
        {limitMessage && <p className="menu-lead">{limitMessage}</p>}
        {isWin && <p className="menu-lead">You beat the market. Ready for a longer run?</p>}
        <ul className="menu-rows">
          {[
            ['cash', 'Unlimited games', 'Play as often as you like.'],
            ['nasdaq', 'Short selling', 'Bet on falling prices.'],
            ['gold', '10× leverage', 'Multiply your gains and losses.'],
            ['nyc_apartment', '45 and 60-day challenges', 'Build a portfolio over a longer run.'],
          ].map(([sprite, title, description]) => (
            <li key={sprite}>
              <AssetSprite id={sprite} />
              <div><strong>{title}</strong><p>{description}</p></div>
            </li>
          ))}
        </ul>
        <button className="arcade-key" onClick={onCheckout} disabled={loading}>
          {loading ? 'Redirecting…' : requiresLogin ? 'Sign in to upgrade' : 'Unlock Pro · $17.99'}
        </button>
        {error && <p className="menu-error" role="alert">{error}</p>}
        <p className="menu-muted">$17.99 once for lifetime access. No recurring fees.</p>
        {limitMessage && <button className="menu-link" onClick={onClose}>Come back tomorrow</button>}
      </div>
    </ArcadeDialog>
  )
}
