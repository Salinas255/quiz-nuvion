'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '@/store/quizStore'
import { usePageTracking, useAnalytics } from '@/lib/useAnalytics'
import { 
  Shield, 
  Zap, 
  Lock, 
  Check, 
  Star, 
  Play,
  ChevronDown,
  Gift,
  TrendingUp,
  Heart,
  Award,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight
} from 'lucide-react'

// ============================================
// SEGMENT CONFIGURATION
// ============================================
type Segment = 'optimal' | 'moderate' | 'high' | 'veryHigh'

interface SegmentConfig {
  theme: {
    primary: string
    secondary: string
    bg: string
    border: string
    badge: string
  }
  protocol: string
  headline: string
  gap: string
  urgency: 'low' | 'medium' | 'high' | 'critical'
  diagnosis: {
    title: string
    status: string
    description: string
  }
}

const segmentConfig: Record<Segment, SegmentConfig> = {
  optimal: {
    theme: {
      primary: 'emerald-600',
      secondary: 'emerald-500',
      bg: 'emerald-50',
      border: 'emerald-200',
      badge: 'bg-gradient-to-r from-emerald-500 to-teal-500'
    },
    protocol: 'Maintenance Protocol',
    headline: 'Your Cellular Age Is Optimal — Let\'s Keep It That Way',
    gap: '-2 to +3 Years',
    urgency: 'low',
    diagnosis: {
      title: 'Optimal NAD+ Levels',
      status: 'OPTIMAL RANGE',
      description: 'Your NAD+ levels are still in a good range, but beginning the natural decline curve of 30+. This is the ideal moment to protect and maintain your cellular youth before any decline becomes noticeable.'
    }
  },
  moderate: {
    theme: {
      primary: 'amber-600',
      secondary: 'amber-500',
      bg: 'amber-50',
      border: 'amber-200',
      badge: 'bg-gradient-to-r from-amber-500 to-orange-500'
    },
    protocol: 'Reversal Protocol',
    headline: 'Your Body Is Aging 4-8 Years Faster — But We Can Reverse It',
    gap: '+4 to +8 Years',
    urgency: 'medium',
    diagnosis: {
      title: 'Early NAD+ Deficiency',
      status: 'ALERT ZONE',
      description: 'Your body has begun entering an energy deficit. Multiple symptoms indicate your cells are starting to age faster than they should. Early intervention now can reverse these signs within 90 days — this is your window of opportunity.'
    }
  },
  high: {
    theme: {
      primary: 'orange-600',
      secondary: 'orange-500',
      bg: 'orange-50',
      border: 'orange-200',
      badge: 'bg-gradient-to-r from-orange-500 to-rose-500'
    },
    protocol: 'Recovery Protocol',
    headline: 'Your Cellular Age Is 9-15 Years Ahead — Immediate Action Required',
    gap: '+9 to +15 Years',
    urgency: 'high',
    diagnosis: {
      title: 'Systemic NAD+ Deficiency',
      status: 'HIGH RISK',
      description: 'Your body is in "Energy Conservation Mode", shutting down non-essential functions (beauty, libido, mental clarity) to survive. Multiple systems show accelerated aging. Deep NAD+ saturation is critical to restart your metabolism and reverse this decline.'
    }
  },
  veryHigh: {
    theme: {
      primary: 'rose-600',
      secondary: 'rose-500',
      bg: 'rose-50',
      border: 'rose-200',
      badge: 'bg-gradient-to-r from-rose-500 to-pink-500'
    },
    protocol: 'Intensive Rescue Protocol',
    headline: 'Your Cellular Age Is 16+ Years Ahead — Emergency Intervention Needed',
    gap: '+16+ Years',
    urgency: 'critical',
    diagnosis: {
      title: 'Metabolic Emergency',
      status: 'CRITICAL RISK',
      description: 'Your cellular batteries are empty. There is evidence of mitochondrial damage and chronic inflammation across multiple systems. This level of cellular aging requires immediate, intensive intervention. A drastic reset of your energy system is mandatory to see any lasting results.'
    }
  }
}

// ============================================
// MAIN CONTENT COMPONENT (with searchParams)
// ============================================
function ResultsSalesContent() {
  usePageTracking() // Track page view
  const router = useRouter()
  const searchParams = useSearchParams()
  const { trackCTAClick } = useAnalytics()
  const {
    chronologicalAge,
    cellularAge,
    ageDifference,
    resultCategory,
    calculateResults,
  } = useQuizStore()
  
  const [isLoading, setIsLoading] = useState(false)

  // Check for segment query param (for preview/testing)
  const segmentParam = searchParams?.get('segment') as Segment | null
  const isValidSegment = segmentParam && ['optimal', 'moderate', 'high', 'veryHigh'].includes(segmentParam)

  // Ensure results are calculated (unless we're in preview mode)
  useEffect(() => {
    // If preview mode with valid segment, skip validation
    if (isValidSegment) {
      return
    }

    if (!chronologicalAge) {
      router.push('/welcome')
      return
    }

    if (!cellularAge || !resultCategory || ageDifference === null) {
      calculateResults()
    }
  }, [chronologicalAge, cellularAge, resultCategory, ageDifference, calculateResults, router, isValidSegment])

  // Get segment from query param (preview mode) or resultCategory
  const segment: Segment = isValidSegment ? segmentParam : ((resultCategory || 'moderate') as Segment)
  const config = segmentConfig[segment]

  // Calculate gap display string
  const getGapDisplay = (diff: number): string => {
    if (diff <= 3) return '-2 to +3 Years'
    if (diff <= 8) return '+4 to +8 Years'
    if (diff <= 15) return '+9 to +15 Years'
    return '+16+ Years'
  }

  // While redirecting or calculating, avoid rendering (unless in preview mode)
  if (!isValidSegment && (!chronologicalAge || !cellularAge || !resultCategory || ageDifference === null)) {
    return null
  }

  // For preview mode, use mock data
  const displayChronologicalAge = chronologicalAge || 42
  const displayCellularAge = cellularAge || (segment === 'optimal' ? 43 : segment === 'moderate' ? 48 : segment === 'high' ? 54 : 60)
  const displayAgeDifference = ageDifference !== null ? ageDifference : (displayCellularAge - displayChronologicalAge)

  const handleAccessProtocol = () => {
    trackCTAClick('Access Protocol - Results Sales', '/results-sales')
    setIsLoading(true)
    
    // Map segment to VSL page
    const vslPageMap: Record<Segment, string> = {
      moderate: '/reversal-protocol',
      high: '/recovery-protocol',
      veryHigh: '/intensive-rescue-protocol',
      optimal: '/optimal-range'
    }
    
    const targetPage = vslPageMap[segment] || '/results-protocol'
    
    // Simulate loading for 2 seconds
    setTimeout(() => {
      router.push(targetPage)
    }, 2000)
  }

  // Show loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-[#D75679] border-t-transparent rounded-full mx-auto mb-6"
          />
          <h3 className="text-2xl wellness-heading mb-3">
            Generating Your Personalized Protocol...
          </h3>
          <p className="text-[#6B636D]">
            Please wait while we prepare your custom recommendations
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* ============================================ */}
      {/* 1. STICKY RESULT BAR - SEGMENT COLOR */}
      {/* ============================================ */}
      <div className={`sticky top-0 z-50 ${config.theme.badge} text-white py-3 px-4 shadow-lg`}>
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm md:text-base font-semibold">
          <CheckCircle2 className="w-5 h-5" />
          <span>✅ ANALYSIS COMPLETE: {config.protocol} Recommended</span>
        </div>
      </div>

      {/* ============================================ */}
      {/* 2. THE DIAGNOSIS - PREMIUM VISUAL DESIGN */}
      {/* ============================================ */}
      <section className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Explanatory Text - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl wellness-heading mb-4">
            Your Personalized Cellular Health Analysis
          </h2>
          <p className="text-base md:text-lg text-[#6B636D] max-w-3xl mx-auto leading-relaxed mb-2">
            Based on your quiz responses, we've analyzed your daily symptoms, energy patterns, sleep quality, metabolic function, and physiological markers across 7 key domains of cellular aging.
          </p>
          <p className="text-sm md:text-base text-[#58505A] max-w-3xl mx-auto">
            Here's what your body is telling us about your cellular health status:
          </p>
        </motion.div>

        {/* Risk Level Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`${config.theme.badge} p-6 rounded-2xl text-white text-center mb-6 relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <p className="text-sm font-semibold mb-2 opacity-90">YOUR CELLULAR HEALTH PROFILE</p>
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              {config.urgency === 'critical' && '🚨 CRITICAL RISK'}
              {config.urgency === 'high' && '⚠️ HIGH RISK'}
              {config.urgency === 'medium' && '⚡ MODERATE RISK'}
              {config.urgency === 'low' && '✅ OPTIMAL HEALTH'}
            </h3>
            <p className="text-base opacity-90 max-w-2xl mx-auto">
              {config.diagnosis.status} — {config.protocol} Required
            </p>
          </div>
        </motion.div>

        {/* Main Diagnosis Card - Premium Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 mb-6"
        >
          {/* Left Side - Diagnosis Info */}
          <div className={`wellness-card p-6 md:p-8 relative overflow-hidden`}>
            {/* Background Gradient Decoration */}
            <div className={`absolute top-0 right-0 w-64 h-64 ${config.theme.badge} opacity-5 rounded-full blur-3xl`} />
            
            <div className="relative z-10">
              {/* Profile Type */}
              <div className="mb-6">
                <p className="text-xs text-[#9B8FA3] uppercase tracking-wide font-semibold mb-2">
                  YOUR PROFILE TYPE
                </p>
                <h3 className="text-2xl md:text-3xl wellness-heading mb-4">
                  {config.urgency === 'critical' && 'Metabolic Emergency Patient'}
                  {config.urgency === 'high' && 'Advanced Aging Profile'}
                  {config.urgency === 'medium' && 'Early Warning Profile'}
                  {config.urgency === 'low' && 'Optimal Wellness Profile'}
                </h3>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-xl">
                <div className={`p-3 rounded-xl ${config.theme.badge}`}>
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#9B8FA3] uppercase tracking-wide font-semibold mb-1">
                    Diagnosis Status
                  </p>
                  <span className={`text-sm font-bold text-${config.theme.primary}`}>
                    {config.diagnosis.status}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#2A2328] mb-2 uppercase tracking-wide">
                  What This Means:
                </h4>
                <p className="text-sm text-[#58505A] leading-relaxed">
                  {config.diagnosis.description}
                </p>
              </div>

              {/* Protocol Recommendation */}
              <div className={`p-4 rounded-xl border-2 border-${config.theme.border} bg-${config.theme.bg}/30`}>
                <p className="text-xs text-[#9B8FA3] uppercase tracking-wide font-semibold mb-1">
                  Recommended Protocol
                </p>
                <p className={`text-lg font-bold text-${config.theme.primary}`}>
                  {config.protocol}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Age Chart */}
          <div className="wellness-card p-6 md:p-8">
            <h4 className="text-lg wellness-heading mb-6 text-center">
              Cellular Age Analysis
            </h4>

            {/* Circular Chart Comparison */}
            <div className="flex items-center justify-center gap-8 mb-8">
              {/* Chronological Age Circle */}
              <div className="text-center">
                <div className="relative w-28 h-28 md:w-32 md:h-32 mx-auto mb-3">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      stroke="#10b981"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray="283"
                      strokeDashoffset="85"
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl md:text-3xl font-bold text-emerald-600">{displayChronologicalAge}</p>
                      <p className="text-xs text-[#9B8FA3]">years</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#2A2328]">Chronological</p>
                <p className="text-xs text-[#9B8FA3]">Your Real Age</p>
              </div>

              {/* VS Separator */}
              <div className="text-2xl font-bold text-[#9B8FA3]">VS</div>

              {/* Cellular Age Circle */}
              <div className="text-center">
                <div className="relative w-28 h-28 md:w-32 md:h-32 mx-auto mb-3">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      stroke={`url(#gradient-${segment})`}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray="283"
                      strokeDashoffset="50"
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id={`gradient-${segment}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" className={`text-${config.theme.primary}`} stopColor="currentColor" />
                        <stop offset="100%" className={`text-${config.theme.secondary}`} stopColor="currentColor" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className={`text-2xl md:text-3xl font-bold text-${config.theme.primary}`}>{displayCellularAge}</p>
                      <p className="text-xs text-[#9B8FA3]">years</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#2A2328]">Cellular</p>
                <p className="text-xs text-[#9B8FA3]">How Old Your Body Acts</p>
              </div>
            </div>

            {/* Gap Display */}
            <div className={`p-5 rounded-2xl ${config.theme.badge} text-center text-white relative overflow-hidden`}>
              <div className="absolute inset-0 bg-white/10" />
              <div className="relative z-10">
                <p className="text-sm font-semibold mb-1 opacity-90">Your Cellular Age Gap</p>
                <p className="text-4xl md:text-5xl font-bold mb-1">
                  {displayAgeDifference > 0 ? `+${displayAgeDifference}` : displayAgeDifference} {Math.abs(displayAgeDifference) === 1 ? 'Year' : 'Years'}
                </p>
                <p className="text-sm opacity-90">
                  {config.urgency === 'critical' && '🚨 Critical - Immediate action required'}
                  {config.urgency === 'high' && '⚠️ High - Action needed soon'}
                  {config.urgency === 'medium' && '⚡ Moderate - Reversible with intervention'}
                  {config.urgency === 'low' && '✅ Optimal - Maintain with protocol'}
                </p>
              </div>
            </div>

            {/* Stats Grid - Improved */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-5 h-5 text-[#9B89C7]" />
                </div>
                <p className="text-xs text-[#9B8FA3] mb-1 font-semibold uppercase tracking-wide">Expected Timeline</p>
                <p className="text-lg font-bold text-[#2A2328]">90 Days</p>
                <p className="text-xs text-[#6B636D] mt-1">Full Protocol</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-xs text-[#9B8FA3] mb-1 font-semibold uppercase tracking-wide">Success Rate</p>
                <p className="text-lg font-bold text-[#2A2328]">94%</p>
                <p className="text-xs text-[#6B636D] mt-1">Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Findings Summary - Reorganized */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="wellness-card p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#D75679] to-[#9B89C7]">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-lg md:text-xl wellness-heading">
              Key Findings From Your Assessment
            </h4>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${config.theme.badge}`} />
                <p className="text-sm font-bold text-[#2A2328]">Energy Deficit</p>
              </div>
              <p className="text-sm text-[#6B636D] leading-relaxed">
                Your mitochondria are producing less ATP than optimal, causing fatigue and low vitality.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${config.theme.badge}`} />
                <p className="text-sm font-bold text-[#2A2328]">NAD+ Declining</p>
              </div>
              <p className="text-sm text-[#6B636D] leading-relaxed">
                This critical cofactor for cellular repair is below ideal levels, accelerating visible aging.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${config.theme.badge}`} />
                <p className="text-sm font-bold text-[#2A2328]">Slower Recovery</p>
              </div>
              <p className="text-sm text-[#6B636D] leading-relaxed">
                Your cellular repair mechanisms are slowing down, requiring intervention to restore function.
              </p>
            </div>
          </div>

          {/* CTA Button to Protocol Page */}
          <div className="text-center pt-6 border-t border-gray-200">
            <p className="text-sm text-[#6B636D] mb-4">
              Ready to see your personalized protocol?
            </p>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAccessProtocol}
              className={`wellness-button text-lg px-10 py-5 inline-flex items-center gap-3 ${config.theme.badge}`}
            >
              <span>Access My Personalized Protocol Now</span>
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

// ============================================
// MAIN EXPORT WITH SUSPENSE
// ============================================
export default function ResultsSalesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#D75679] border-t-transparent rounded-full mx-auto mb-6 animate-spin" />
          <h3 className="text-2xl wellness-heading mb-3">Loading...</h3>
        </div>
      </div>
    }>
      <ResultsSalesContent />
    </Suspense>
  )
}

