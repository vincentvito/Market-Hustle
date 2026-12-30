'use client'

import { useEffect, useState } from 'react'
import { useStore } from 'zustand'
import { toast } from 'sonner'
import { ArcadeMarket } from '@/components/game/trading/ArcadeMarket'
import { ASSETS } from '@/lib/game/assets'
import { createPracticeMarket } from './sample'
import { Orders } from './Orders'

const layouts = ['a', 'b', 'c', 'd'] as const
export type Layout = typeof layouts[number]

// Keep links from the first round of previews working.
const previous = ['split', 'shared', 'classic', 'target']

export function TradePreview() {
  const [market] = useState(createPracticeMarket)
  const game = useStore(market)
  const [layout, setLayout] = useState<Layout>()
  const asset = ASSETS.find(a => a.id === game.selectedAsset)

  useEffect(() => {
    const readLayout = () => {
      const hash = location.hash.slice(1).toLowerCase()
      setLayout(layouts.find(l => l === hash) ?? layouts[previous.indexOf(hash)] ?? 'a')
    }
    const shortcut = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const next = layouts.find(l => l === event.key.toLowerCase())
      if (next) location.hash = next
    }
    readLayout()
    market.getState().selectAsset('btc')
    window.addEventListener('hashchange', readLayout)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('hashchange', readLayout)
      window.removeEventListener('keydown', shortcut)
    }
  }, [market])

  const message = game.activeBuyMessage || game.activeSellToast?.message || game.activeErrorMessage
  useEffect(() => {
    if (asset && !message) toast.dismiss('trade')
    if (!message) return
    toast(message, { id: 'trade', duration: 1600 })
    market.setState({ activeBuyMessage: null, activeSellToast: null, activeErrorMessage: null })
  }, [message, market, asset])

  return (
    <main className="arcade-game flex flex-col h-full" data-layout={layout}>
      <nav className="arcade-tabs" aria-label="Trade alternatives">
        {layouts.map(name => (
          <button key={name} className={name === layout ? 'is-active' : ''} aria-pressed={name === layout}
            onClick={() => { location.hash = name }}>{name.toUpperCase()}</button>
        ))}
      </nav>
      <ArcadeMarket store={market} />
      {layout && asset && (
        <Orders key={asset.id} asset={asset} game={game} layout={layout} onClose={() => game.selectAsset(null)} />
      )}
    </main>
  )
}
