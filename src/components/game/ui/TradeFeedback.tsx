'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'
import { useGame } from '@/hooks/useGame'

export function TradeFeedback() {
  const {
    selectedAsset,
    showSettings,
    activeBuyMessage,
    clearBuyMessage,
    activeSellToast,
    clearSellToast,
    activeErrorMessage,
    clearErrorMessage,
    activeInvestmentBuyMessage,
    clearInvestmentBuyMessage,
    activeInvestmentResultToast,
    clearInvestmentResultToast,
  } = useGame()

  const day = useGame(state => state.day)

  useEffect(() => {
    if (day === 1) toast.dismiss()
    else toast.dismiss('trade')
  }, [day])

  // Don't cover the next ticket or Settings with the previous receipt.
  useEffect(() => {
    if (selectedAsset || showSettings) toast.dismiss('trade')
  }, [selectedAsset, showSettings])

  useEffect(() => {
    if (activeBuyMessage) {
      toast(activeBuyMessage, {
        id: 'trade',
        duration: 1600,
        style: {
          background: '#0d1a24',
          border: '1px solid rgba(126, 184, 218, 0.3)',
          color: '#7eb8da',
        },
      })
      clearBuyMessage()
    }
  }, [activeBuyMessage, clearBuyMessage])

  useEffect(() => {
    if (activeSellToast) {
      const { message, isProfit } = activeSellToast
      toast(message, {
        id: 'trade',
        duration: 1800,
        style: {
          background: isProfit ? '#0a2015' : '#200a0a',
          border: `1px solid ${isProfit ? 'rgba(0, 255, 136, 0.3)' : 'rgba(255, 82, 82, 0.3)'}`,
          color: isProfit ? '#00ff88' : '#ff5252',
        },
      })
      clearSellToast()
    }
  }, [activeSellToast, clearSellToast])

  useEffect(() => {
    if (activeErrorMessage) {
      toast.error(activeErrorMessage, {
        duration: 2500,
        style: {
          background: '#200a0a',
          border: '1px solid rgba(255, 82, 82, 0.3)',
          color: '#ff5252',
        },
      })
      clearErrorMessage()
    }
  }, [activeErrorMessage, clearErrorMessage])

  useEffect(() => {
    if (activeInvestmentBuyMessage) {
      toast(activeInvestmentBuyMessage, {
        duration: 2500,
        style: {
          background: '#0d1a24',
          border: '1px solid rgba(126, 184, 218, 0.3)',
          color: '#7eb8da',
        },
      })
      clearInvestmentBuyMessage()
    }
  }, [activeInvestmentBuyMessage, clearInvestmentBuyMessage])

  useEffect(() => {
    if (activeInvestmentResultToast) {
      const { message, isProfit } = activeInvestmentResultToast
      toast(message, {
        duration: 3500,
        style: {
          background: isProfit ? '#0a2015' : '#200a0a',
          border: `1px solid ${isProfit ? 'rgba(0, 255, 136, 0.3)' : 'rgba(255, 82, 82, 0.3)'}`,
          color: isProfit ? '#00ff88' : '#ff5252',
        },
      })
      clearInvestmentResultToast()
    }
  }, [activeInvestmentResultToast, clearInvestmentResultToast])

  return null
}
