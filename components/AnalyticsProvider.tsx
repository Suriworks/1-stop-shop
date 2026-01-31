'use client'

import { useEffect } from 'react'
import { initAnalytics, getAnalytics } from '@/lib/analytics'

export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize analytics tracking
    initAnalytics()

    // Cleanup on unmount
    return () => {
      const tracker = getAnalytics()
      if (tracker) {
        tracker.endSession()
      }
    }
  }, [])

  return <>{children}</>
}
