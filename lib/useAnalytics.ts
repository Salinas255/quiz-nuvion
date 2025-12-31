// ============================================
// ANALYTICS HOOK - Easy tracking for pages
// ============================================
import { useEffect } from 'react'
import { useAnalyticsStore } from '@/store/analyticsStore'
import { usePathname } from 'next/navigation'

export function usePageTracking() {
  const pathname = usePathname()
  const { trackPageView, currentSessionId, startSession } = useAnalyticsStore()

  useEffect(() => {
    // Start session if not exists
    if (!currentSessionId) {
      startSession()
    }

    // Track page view
    if (pathname) {
      trackPageView(pathname)
    }
  }, [pathname, currentSessionId, startSession, trackPageView])
}

export function useAnalytics() {
  const store = useAnalyticsStore()
  return store
}

