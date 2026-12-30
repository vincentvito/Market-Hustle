import type { ReactNode } from 'react'
import { GameDialog } from './ArcadePanel'

interface DealDialogProps {
  art: 'startup' | 'deal' | 'portfolio' | 'investigation'
  title: string
  headline: string
  loss?: boolean
  metrics: ReactNode
  children: ReactNode
  actions: ReactNode
}

export function DealDialog({ art, title, headline, loss, metrics, children, actions }: DealDialogProps) {
  return (
    <GameDialog
      art={art}
      title={<>{title} <span>{headline}</span></>}
      className={`play-summary play-deal${loss ? ' play-loss' : ''}`}
    >
      <div className="play-scroll" tabIndex={0} role="region" aria-label="Details">
        <dl className="play-metrics">{metrics}</dl>
        <div className="deal-details">{children}</div>
      </div>
      <footer>{actions}</footer>
    </GameDialog>
  )
}
