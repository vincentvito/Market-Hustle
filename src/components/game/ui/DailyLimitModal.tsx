'use client'

import { useGame } from '@/hooks/useGame'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { REGISTERED_FREE_DAILY_LIMIT } from '@/lib/game/userState'
import { ProUpgradeDialog } from './ProUpgradeDialog'

export function DailyLimitModal() {
  const showDailyLimitModal = useGame(state => state.showDailyLimitModal)
  const setShowDailyLimitModal = useGame(state => state.setShowDailyLimitModal)
  const { checkout, loading, error } = useStripeCheckout()

  return (
    <ProUpgradeDialog
      isOpen={showDailyLimitModal}
      onClose={() => setShowDailyLimitModal(false)}
      onCheckout={checkout}
      loading={loading}
      error={error}
      isWin={false}
      limitMessage={`You’ve used your ${REGISTERED_FREE_DAILY_LIMIT === 1 ? 'free game' : `${REGISTERED_FREE_DAILY_LIMIT} free games`} for today.`}
    />
  )
}
