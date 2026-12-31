'use client'

import { useState, useEffect, useRef, type CSSProperties } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useGame } from '@/hooks/useGame'
import { ASSETS } from '@/lib/game/assets'
import type { LuxuryAssetId } from '@/lib/game/types'
import { isDev } from '@/lib/env'
import { ArcadeHud, ArcadeIcon } from '../ui/ArcadeHud'
import { NewsPanel } from '../ui/NewsPanel'
import { PortfolioOverlay } from '../ui/PortfolioOverlay'
import { NewsDetailOverlay } from '../ui/NewsDetailOverlay'
import { StartupOfferOverlay } from '../ui/StartupOfferOverlay'
import { PEExitOfferOverlay } from '../ui/PEExitOfferOverlay'
import { EncounterPopup } from '../ui/EncounterPopup'
import { ElectionPopup } from '../ui/ElectionPopup'
import { LiquidationSelectionOverlay } from '../ui/LiquidationSelectionOverlay'
import { InvestmentResultOverlay } from '../ui/InvestmentResultOverlay'
import { AssetGrid } from '../trading/AssetGrid'
import { TradeSheet } from '../trading/TradeSheet'
import { InteractiveTutorial, isTutorialSeen } from '../ui/HowToPlayModal'
import { TradeFeedback } from '../ui/TradeFeedback'
import { ActionsModal } from '../ui/ActionsModal'
import { GiftsModal } from '../ui/GiftsModal'
import { TransferDialog } from '../ui/TransferDialog'
import { RoomProgressBar } from '../rooms/RoomProgressBar'

export function GameScreen() {
  const {
    triggerNextDay,
    selectAsset,
    setShowPortfolio,
    setShowSettings,
    showTutorial,
    selectedAsset: selectedAssetId,
    getNetWorth,
    leveragedPositions,
    shortPositions,
    prices,
    setPendingLifestyleAsset,
    setPendingLuxuryAsset,
    setActiveActionsTab,
    setShowActionsModal,
    pendingGameOver,
    day,
    gameDuration,
  } = useGame(useShallow(state => ({
    triggerNextDay: state.triggerNextDay,
    selectAsset: state.selectAsset,
    setShowPortfolio: state.setShowPortfolio,
    setShowSettings: state.setShowSettings,
    showTutorial: state.showTutorial,
    selectedAsset: state.selectedAsset,
    getNetWorth: state.getNetWorth,
    leveragedPositions: state.leveragedPositions,
    shortPositions: state.shortPositions,
    prices: state.prices,
    setPendingLifestyleAsset: state.setPendingLifestyleAsset,
    setPendingLuxuryAsset: state.setPendingLuxuryAsset,
    setActiveActionsTab: state.setActiveActionsTab,
    setShowActionsModal: state.setShowActionsModal,
    pendingGameOver: state.pendingGameOver,
    day: state.day,
    gameDuration: state.gameDuration,
  })))
  const [showOffshoreTrust, setShowOffshoreTrust] = useState(false)
  const [showCreditCards, setShowCreditCards] = useState(false)
  const [portfolioPositionId, setPortfolioPositionId] = useState<string>()
  const lastAdvanceTapRef = useRef(0)

  useEffect(() => {
    const openSettings = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.repeat || event.defaultPrevented || showTutorial ||
          document.fullscreenElement || document.querySelector('dialog[open]')) return
      event.preventDefault()
      setShowSettings(true)
    }
    window.addEventListener('keydown', openSettings)
    return () => window.removeEventListener('keydown', openSettings)
  }, [setShowSettings, showTutorial])

  // DEV: Shift+E to skip to end screen
  useEffect(() => {
    if (!isDev) return
    const handler = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === 'E') {
        useGame.getState().setScreen('win')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Show interactive tutorial on first game only + preload modal artwork during idle time
  useEffect(() => {
    if (!isTutorialSeen()) {
      useGame.setState({ showTutorial: true })
    }
    const preload = () => {
      for (const src of [
        '/arcade/milestones.png',
        '/arcade/wings.svg',
        '/arcade/finance.webp',
        '/arcade/catalog.webp',
        '/arcade/ventures.webp',
        '/arcade/events.webp',
        '/arcade/ending.webp?v=2',
      ]) {
        const img = new Image()
        img.src = src
      }
    }
    const timer = typeof requestIdleCallback === 'function'
      ? requestIdleCallback(preload, { timeout: 2500 })
      : window.setTimeout(preload, 1000)
    return () => {
      if (typeof cancelIdleCallback === 'function' && typeof timer === 'number') cancelIdleCallback(timer)
      else window.clearTimeout(timer)
    }
  }, [])

  const netWorth = getNetWorth()
  const leveragedExposure = leveragedPositions.reduce((sum, pos) => sum + pos.debtAmount, 0)
  const shortExposure = shortPositions.reduce((sum, pos) => sum + pos.qty * (prices[pos.assetId] || 0), 0)
  const totalExposure = leveragedExposure + shortExposure

  const hasExposure = totalExposure > 0
  const isCritical = hasExposure && netWorth < totalExposure * 0.15
  const isHighRisk = hasExposure && !isCritical && netWorth < totalExposure * 0.3

  const handlePortfolioAssetSelect = (assetId: string, positionId?: string) => {
    setShowPortfolio(false)
    setPortfolioPositionId(positionId)
    selectAsset(assetId)
  }

  const handlePortfolioLifestyleSelect = (assetId: string) => {
    setShowPortfolio(false)
    setPendingLifestyleAsset(assetId)
  }

  const handlePortfolioLuxurySelect = (assetId: LuxuryAssetId) => {
    setShowPortfolio(false)
    setPendingLuxuryAsset(assetId)
    setActiveActionsTab('buy')
    setShowActionsModal(true)
  }

  const handleNextDayClick = () => {
    const now = Date.now()
    // Prevent an accidental double-tap on day N-1 from immediately pressing FINISH on day N.
    if (day >= gameDuration && !pendingGameOver && now - lastAdvanceTapRef.current < 350) {
      return
    }
    lastAdvanceTapRef.current = now
    triggerNextDay()
  }

  const selectedAsset = selectedAssetId
    ? ASSETS.find(a => a.id === selectedAssetId)
    : null

  return (
    <div className="bg-mh-bg flex flex-col h-full relative arcade-game">
      <TradeFeedback />
      {showTutorial && <InteractiveTutorial onClose={() => useGame.setState({ showTutorial: false })} />}
      <ActionsModal />
      <GiftsModal />
      <ArcadeHud onDebtClick={() => setShowCreditCards(true)} />
      <RoomProgressBar />
      <PortfolioOverlay
        onSelectAsset={handlePortfolioAssetSelect}
        onSelectLifestyle={handlePortfolioLifestyleSelect}
        onSelectLuxury={handlePortfolioLuxurySelect}
      />
      <NewsDetailOverlay />
      <StartupOfferOverlay />
      <PEExitOfferOverlay />
      <EncounterPopup />
      <LiquidationSelectionOverlay />
      <ElectionPopup />
      <InvestmentResultOverlay />
      <NewsPanel />

      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
        <AssetGrid />
      </div>

      {(isHighRisk || isCritical) && (
        <div
          className={`arcade-frame px-3 py-1.5 text-center text-xs font-bold shrink-0 ${
            isCritical ? 'text-mh-loss-red' : 'text-mh-news'
          }`}
          style={{
            '--line': isCritical ? '#ff6074' : '#ffdd73',
            '--panel': isCritical ? '#2a0b1a' : '#241c07',
          } as CSSProperties}
        >
          {isCritical
            ? '⚠️ CRITICAL: One bad day could wipe you out!'
            : '⚠️ HIGH RISK: Your leverage exposure is dangerous'}
        </div>
      )}

      {/* Bottom Action Bar */}
      <div className="arcade-actions arcade-frame">
        <button
          type="button"
          aria-label="Settings"
          aria-haspopup="dialog"
          onClick={() => setShowSettings(true)}
          className="h-12 w-10 sm:w-12 flex items-center justify-center text-mh-text-dim hover:text-mh-text-bright cursor-pointer bg-transparent border-2 border-mh-border rounded flex-shrink-0"
          title="Settings"
        >
          <ArcadeIcon icon="settings" />
        </button>

        <button
          type="button"
          aria-label="Offshore Trust"
          aria-haspopup="dialog"
          onClick={() => setShowOffshoreTrust(true)}
          className="h-12 w-10 sm:w-12 flex items-center justify-center text-mh-text-dim hover:text-mh-text-bright cursor-pointer bg-transparent border-2 border-mh-border rounded flex-shrink-0"
          title="Offshore Trust"
        >
          <ArcadeIcon icon="bank" />
        </button>

        <button
          type="button"
          aria-label="Credit Cards"
          aria-haspopup="dialog"
          onClick={() => setShowCreditCards(true)}
          className="h-12 w-10 sm:w-12 flex items-center justify-center text-mh-text-dim hover:text-mh-text-bright cursor-pointer bg-transparent border-2 border-mh-border rounded flex-shrink-0"
          title="Credit Cards"
        >
          <ArcadeIcon icon="card" />
        </button>

        <button
          type="button"
          aria-label="Actions"
          aria-haspopup="dialog"
          onClick={() => setShowActionsModal(true)}
          className="h-12 w-10 sm:w-12 flex items-center justify-center text-mh-text-dim hover:text-mh-text-bright cursor-pointer bg-transparent border-2 border-mh-border rounded flex-shrink-0"
          title="Actions"
        >
          <ArcadeIcon icon="target" />
        </button>

        <button
          id="tutorial-next-day"
          onClick={handleNextDayClick}
          className="arcade-key"
        >
          {pendingGameOver ? 'GAME OVER' : day >= gameDuration ? 'FINISH' : <>NEXT DAY <ArcadeIcon icon="next" /></>}
        </button>
      </div>

      {showOffshoreTrust && (
        <TransferDialog account="vault" onClose={() => setShowOffshoreTrust(false)} />
      )}
      {showCreditCards && (
        <TransferDialog account="credit" onClose={() => setShowCreditCards(false)} />
      )}

      {selectedAsset && (
        <TradeSheet
          key={selectedAsset.id}
          asset={selectedAsset}
          positionId={portfolioPositionId}
          onClose={() => {
            setPortfolioPositionId(undefined)
            selectAsset(null)
          }}
        />
      )}
    </div>
  )
}
