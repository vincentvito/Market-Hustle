'use client'

import { Suspense } from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import { TierSync } from '@/components/TierSync'
import { PaymentSuccessHandler } from '@/components/PaymentSuccessHandler'
import { AutoStartHandler } from '@/components/AutoStartHandler'
import { PostHogProvider } from '@/components/PostHogProvider'
import { OnboardingModal } from '@/components/OnboardingModal'

export function Providers({ children }: { children: React.ReactNode }) {
  // Hydrate the session and its consumers together. Otherwise a fast session
  // can change the menu before React attaches to the server's guest markup.
  return (
    <Suspense fallback={null}>
      <AuthProvider>
        <TierSync />
        <OnboardingModal />
        <PostHogProvider>
          <PaymentSuccessHandler />
          <AutoStartHandler />
          {children}
        </PostHogProvider>
      </AuthProvider>
    </Suspense>
  )
}
