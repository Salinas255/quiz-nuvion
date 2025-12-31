// ============================================
// ANALYTICS STORE - FUNNEL TRACKING & METRICS
// ============================================
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

// ============================================
// TYPES
// ============================================

export interface AnalyticsEvent {
  id: string
  sessionId: string
  timestamp: number
  eventType: 'page_view' | 'quiz_start' | 'question_answered' | 'quiz_complete' | 'cta_click' | 'exit'
  page: string
  metadata?: Record<string, any>
}

export interface Session {
  id: string
  startTime: number
  endTime?: number
  events: AnalyticsEvent[]
  completed: boolean
  convertedToSales: boolean
  quizAnswers?: Record<string, any>
  cellularAge?: number
  segment?: string
}

export interface FunnelMetrics {
  totalSessions: number
  totalCompletions: number
  conversionRate: number
  averageTime: number
  dropOffByPage: Record<string, number>
  pageViews: Record<string, number>
  questionAnswers: Record<string, Record<string, number>>
}

interface AnalyticsState {
  currentSessionId: string | null
  sessions: Session[]
  
  // Actions
  startSession: () => string
  endSession: () => void
  trackEvent: (eventType: AnalyticsEvent['eventType'], page: string, metadata?: Record<string, any>) => void
  trackPageView: (page: string) => void
  trackQuizStart: () => void
  trackQuestionAnswer: (questionId: string, answer: string, score: number) => void
  trackQuizComplete: (cellularAge: number, segment: string) => void
  trackCTAClick: (ctaName: string, page: string) => void
  
  // Metrics
  getMetrics: () => FunnelMetrics
  getSessions: (limit?: number) => Session[]
  clearAnalytics: () => void
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substring(7)}`
}

const getCurrentSession = (sessions: Session[], sessionId: string | null): Session | undefined => {
  if (!sessionId) return undefined
  return sessions.find(s => s.id === sessionId)
}

// ============================================
// STORE
// ============================================

export const useAnalyticsStore = create<AnalyticsState>()(
  persist(
    (set, get) => ({
      currentSessionId: null,
      sessions: [],
      
      startSession: () => {
        const sessionId = generateSessionId()
        const newSession: Session = {
          id: sessionId,
          startTime: Date.now(),
          events: [],
          completed: false,
          convertedToSales: false,
        }
        
        set(state => ({
          currentSessionId: sessionId,
          sessions: [...state.sessions, newSession]
        }))
        
        return sessionId
      },
      
      endSession: () => {
        const { currentSessionId, sessions } = get()
        if (!currentSessionId) return
        
        set({
          sessions: sessions.map(s => 
            s.id === currentSessionId 
              ? { ...s, endTime: Date.now() }
              : s
          ),
          currentSessionId: null
        })
      },
      
      trackEvent: (eventType, page, metadata) => {
        const { currentSessionId, sessions } = get()
        if (!currentSessionId) return
        
        const event: AnalyticsEvent = {
          id: `event_${Date.now()}_${Math.random().toString(36).substring(7)}`,
          sessionId: currentSessionId,
          timestamp: Date.now(),
          eventType,
          page,
          metadata
        }
        
        set({
          sessions: sessions.map(s =>
            s.id === currentSessionId
              ? { ...s, events: [...s.events, event] }
              : s
          )
        })
      },
      
      trackPageView: (page) => {
        get().trackEvent('page_view', page)
      },
      
      trackQuizStart: () => {
        get().trackEvent('quiz_start', '/quiz')
      },
      
      trackQuestionAnswer: (questionId, answer, score) => {
        const { currentSessionId, sessions } = get()
        if (!currentSessionId) return
        
        get().trackEvent('question_answered', '/quiz', {
          questionId,
          answer,
          score
        })
        
        // Update session with quiz answers
        set({
          sessions: sessions.map(s =>
            s.id === currentSessionId
              ? {
                  ...s,
                  quizAnswers: {
                    ...(s.quizAnswers || {}),
                    [questionId]: { answer, score }
                  }
                }
              : s
          )
        })
      },
      
      trackQuizComplete: (cellularAge, segment) => {
        const { currentSessionId, sessions } = get()
        if (!currentSessionId) return
        
        get().trackEvent('quiz_complete', '/processing', {
          cellularAge,
          segment
        })
        
        set({
          sessions: sessions.map(s =>
            s.id === currentSessionId
              ? {
                  ...s,
                  completed: true,
                  cellularAge,
                  segment
                }
              : s
          )
        })
      },
      
      trackCTAClick: (ctaName, page) => {
        const { currentSessionId, sessions } = get()
        if (!currentSessionId) return
        
        get().trackEvent('cta_click', page, { ctaName })
        
        // If it's a sales CTA, mark as converted
        if (ctaName.toLowerCase().includes('buy') || ctaName.toLowerCase().includes('purchase')) {
          set({
            sessions: sessions.map(s =>
              s.id === currentSessionId
                ? { ...s, convertedToSales: true }
                : s
            )
          })
        }
      },
      
      getMetrics: (): FunnelMetrics => {
        const { sessions } = get()
        
        const totalSessions = sessions.length
        const totalCompletions = sessions.filter(s => s.completed).length
        const conversionRate = totalSessions > 0 ? (totalCompletions / totalSessions) * 100 : 0
        
        // Calculate average time
        const completedSessions = sessions.filter(s => s.endTime)
        const averageTime = completedSessions.length > 0
          ? completedSessions.reduce((sum, s) => sum + (s.endTime! - s.startTime), 0) / completedSessions.length
          : 0
        
        // Drop-off by page
        const dropOffByPage: Record<string, number> = {}
        const pageViews: Record<string, number> = {}
        
        sessions.forEach(session => {
          const pages = session.events
            .filter(e => e.eventType === 'page_view')
            .map(e => e.page)
          
          pages.forEach(page => {
            pageViews[page] = (pageViews[page] || 0) + 1
          })
          
          // Find last page before exit
          if (!session.completed && pages.length > 0) {
            const lastPage = pages[pages.length - 1]
            dropOffByPage[lastPage] = (dropOffByPage[lastPage] || 0) + 1
          }
        })
        
        // Question answers distribution
        const questionAnswers: Record<string, Record<string, number>> = {}
        sessions.forEach(session => {
          if (session.quizAnswers) {
            Object.entries(session.quizAnswers).forEach(([questionId, data]: [string, any]) => {
              if (!questionAnswers[questionId]) {
                questionAnswers[questionId] = {}
              }
              const answer = data.answer || 'unknown'
              questionAnswers[questionId][answer] = (questionAnswers[questionId][answer] || 0) + 1
            })
          }
        })
        
        return {
          totalSessions,
          totalCompletions,
          conversionRate,
          averageTime,
          dropOffByPage,
          pageViews,
          questionAnswers
        }
      },
      
      getSessions: (limit?: number) => {
        const { sessions } = get()
        const sortedSessions = [...sessions].sort((a, b) => b.startTime - a.startTime)
        return limit ? sortedSessions.slice(0, limit) : sortedSessions
      },
      
      clearAnalytics: () => {
        set({
          currentSessionId: null,
          sessions: []
        })
      }
    }),
    {
      name: 'wellness-quiz-analytics',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sessions: state.sessions,
        currentSessionId: state.currentSessionId
      })
    }
  )
)

