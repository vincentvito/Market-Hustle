'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { AuthProvider } from '@/contexts/AuthContext'
import { PaymentSuccessHandler } from '@/components/PaymentSuccessHandler'
import { PostHogPageView } from '@/components/PostHogProvider'
import { OnboardingModal } from '@/components/OnboardingModal'
import { TierSync } from '@/components/TierSync'

const AutoStartHandler = dynamic(() => import('@/components/AutoStartHandler').then(m => ({ default: m.AutoStartHandler })), { ssr: false })

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <TierSync />
      <OnboardingModal />
      <Suspense fallback={null}>
        <PostHogPageView />
        <PaymentSuccessHandler />
        <AutoStartHandler />
      </Suspense>
      {children}
    </AuthProvider>
  )
}
