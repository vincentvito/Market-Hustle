'use client'

import { Suspense, useState } from 'react'
import dynamic from 'next/dynamic'
import { AuthProvider } from '@/contexts/AuthContext'
import { PaymentSuccessHandler } from '@/components/PaymentSuccessHandler'
import { PostHogPageView } from '@/components/PostHogProvider'
import { OnboardingModal } from '@/components/OnboardingModal'
import { TierSync } from '@/components/TierSync'

const AutoStartHandler = dynamic(() => import('@/components/AutoStartHandler').then(m => ({ default: m.AutoStartHandler })), { ssr: false })

export function Providers({ children }: { children: React.ReactNode }) {
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false)

  return (
    <AuthProvider>
      <TierSync />
      <OnboardingModal suppressed={paymentDialogOpen} />
      <Suspense fallback={null}>
        <PostHogPageView />
        <PaymentSuccessHandler onOpenChange={setPaymentDialogOpen} />
        <AutoStartHandler />
      </Suspense>
      {children}
    </AuthProvider>
  )
}
