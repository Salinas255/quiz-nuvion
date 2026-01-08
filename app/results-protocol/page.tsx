'use client'

import { useState, useEffect, Suspense, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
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
  CheckCircle2
} from 'lucide-react'
import Image from 'next/image'

// Same segment config as results-sales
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
  }
}

function ResultsProtocolContent() {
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
  
  const [showCTA, setShowCTA] = useState(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const videoRef = useRef<HTMLDivElement>(null)
  const videoRef2 = useRef<HTMLDivElement>(null)
  const videoRef3 = useRef<HTMLDivElement>(null)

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

  // While redirecting or calculating, avoid rendering (unless in preview mode)
  if (!isValidSegment && (!chronologicalAge || !cellularAge || !resultCategory || ageDifference === null)) {
    return null
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCTA(true)
    }, 3000)
    
    return () => clearTimeout(timer)
  }, [])

  // Carregar primeiro vídeo do Vturb
  useEffect(() => {
    if (videoRef.current && !videoRef.current.querySelector('vturb-smartplayer')) {
      // Criar elemento do player
      const player = document.createElement('vturb-smartplayer')
      player.setAttribute('id', 'vid-696002e7b6d47b63694863c1')
      player.setAttribute('style', 'display: block; margin: 0 auto; width: 100%; height: 100%;')
      
      videoRef.current.appendChild(player)

      // Carregar script do player
      const script = document.createElement('script')
      script.src = 'https://scripts.converteai.net/267e8a8b-41fc-4db2-b53c-91040057384c/players/696002e7b6d47b63694863c1/v4/player.js'
      script.async = true
      document.head.appendChild(script)

      return () => {
        // Cleanup se necessário
        if (videoRef.current && player.parentNode) {
          videoRef.current.removeChild(player)
        }
      }
    }
  }, [])

  // Carregar segundo vídeo do Vturb
  useEffect(() => {
    if (videoRef2.current && !videoRef2.current.querySelector('vturb-smartplayer')) {
      // Criar elemento do player
      const player = document.createElement('vturb-smartplayer')
      player.setAttribute('id', 'vid-695fa365e9321dd80f621c8b')
      player.setAttribute('style', 'display: block; margin: 0 auto; width: 100%; height: 100%;')
      
      videoRef2.current.appendChild(player)

      // Carregar script do player
      const script = document.createElement('script')
      script.src = 'https://scripts.converteai.net/267e8a8b-41fc-4db2-b53c-91040057384c/players/695fa365e9321dd80f621c8b/v4/player.js'
      script.async = true
      document.head.appendChild(script)

      return () => {
        // Cleanup se necessário
        if (videoRef2.current && player.parentNode) {
          videoRef2.current.removeChild(player)
        }
      }
    }
  }, [])

  // Carregar terceiro vídeo do Vturb
  useEffect(() => {
    if (videoRef3.current && !videoRef3.current.querySelector('vturb-smartplayer')) {
      // Criar elemento do player
      const player = document.createElement('vturb-smartplayer')
      player.setAttribute('id', 'vid-695fa38eda723d6f868482b9')
      player.setAttribute('style', 'display: block; margin: 0 auto; width: 100%; height: 100%;')
      
      videoRef3.current.appendChild(player)

      // Carregar script do player
      const script = document.createElement('script')
      script.src = 'https://scripts.converteai.net/267e8a8b-41fc-4db2-b53c-91040057384c/players/695fa38eda723d6f868482b9/v4/player.js'
      script.async = true
      document.head.appendChild(script)

      return () => {
        // Cleanup se necessário
        if (videoRef3.current && player.parentNode) {
          videoRef3.current.removeChild(player)
        }
      }
    }
  }, [])

  return (
    <div className="min-h-screen">
      {/* Sticky Bar - Segment Color */}
      <div className={`sticky top-0 z-50 ${config.theme.badge} text-white py-3 px-4 shadow-lg`}>
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm md:text-base font-semibold">
          <CheckCircle2 className="w-5 h-5" />
          <span>✅ ANALYSIS COMPLETE: {config.protocol} Recommended</span>
        </div>
      </div>

      {/* VSL SECTION */}
      <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-5xl wellness-heading mb-4 leading-tight">
            {config.headline}
          </h1>
          <p className="text-lg md:text-xl text-[#6B636D] max-w-3xl mx-auto">
            Watch this short video to understand what's happening inside your cells — and how to fix it.
          </p>
        </motion.div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="wellness-card p-2 mb-6"
        >
          <div className="relative w-full aspect-video rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D75679]/20 to-[#9B89C7]/20" />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl"
            >
              <Play className="w-10 h-10 text-[#D75679] ml-1" fill="currentColor" />
            </motion.button>
            
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-sm font-semibold mb-1">Your Personalized Diagnosis</p>
              <p className="text-xs opacity-80">Dr. Sara explains your results • 4:32</p>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-sm text-[#6B636D] mb-8">
          Watch the full diagnosis from Dr. Sara (Board-Certified Anti-Aging Specialist)
        </p>

        <AnimatePresence>
          {showCTA && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <a href="#pricing">
                <button className="wellness-button text-lg px-8 py-4 inline-flex items-center gap-3">
                  <span>YES! Fix My Cellular Age</span>
                  <TrendingUp className="w-5 h-5" />
                </button>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* THE MECHANISM */}
      <section className="bg-white/60 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl wellness-heading mb-4">
              The "Trojan Horse" Formula
            </h2>
            <p className="text-lg text-[#6B636D] max-w-2xl mx-auto">
              Three synergistic compounds that work together to reverse cellular aging
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="wellness-card p-6 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl wellness-heading mb-3">NR (The Fuel)</h3>
              <p className="text-sm text-[#6B636D] mb-4">
                Nicotinamide Riboside
              </p>
              <p className="text-sm text-[#58505A] leading-relaxed">
                Penetrates cell walls and converts directly into NAD+ — the molecule your mitochondria use to produce cellular energy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="wellness-card p-6 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl wellness-heading mb-3">Resveratrol (The Activator)</h3>
              <p className="text-sm text-[#6B636D] mb-4">
                Trans-Resveratrol
              </p>
              <p className="text-sm text-[#58505A] leading-relaxed">
                Activates sirtuins — your "youth genes" — that control DNA repair, inflammation, and cellular longevity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="wellness-card p-6 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl wellness-heading mb-3">Quercetin (The Shield)</h3>
              <p className="text-sm text-[#6B636D] mb-4">
                Quercetin Phytosome
              </p>
              <p className="text-sm text-[#58505A] leading-relaxed">
                Protects NAD+ from being broken down too quickly and removes "zombie cells" that accelerate aging.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl wellness-heading mb-4">
            Choose Your {config.protocol}
          </h2>
          <p className="text-lg text-[#6B636D]">
            Free shipping on all 2+ bottle orders
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* 1 Bottle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="wellness-card p-6 relative"
          >
            <div className="text-center mb-6">
              <div className="mb-4 flex justify-center items-center min-h-[192px] bg-transparent">
                <img 
                  src="/images/product-1-bottle.png"
                  alt="Nuvion NAD+ Booster - 1 Bottle"
                  className="max-h-48 w-auto object-contain"
                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                  onError={(e) => {
                    console.error('Erro ao carregar imagem:', e.currentTarget.src);
                  }}
                />
              </div>
              <p className="text-sm text-[#6B636D] mb-2">1 Bottle</p>
              <p className="text-4xl wellness-heading mb-1">$59</p>
              <p className="text-sm text-[#9B8FA3]">+ Shipping</p>
              <p className="text-xs text-[#9B8FA3] mt-2">30-day supply</p>
            </div>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <span>60 Capsules</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <span>NR + Resveratrol + Quercetin</span>
              </li>
            </ul>
            
            <a 
              href="https://nuvion.mycartpanda.com/checkout/204426625:1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 rounded-xl border-2 border-gray-200 text-[#2A2328] font-semibold hover:border-[#D75679] hover:bg-pink-50 transition-all inline-block text-center"
            >
              Select
            </a>
          </motion.div>

          {/* 2 Bottles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="wellness-card p-6 relative border-2 border-[#D75679]/30"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-[#D75679] text-white text-xs font-bold px-4 py-1 rounded-full">
                POPULAR
              </span>
            </div>
            
            <div className="text-center mb-6">
              <div className="mb-4 flex justify-center items-center min-h-[192px] bg-transparent">
                <img 
                  src="/images/product-2-bottles.png"
                  alt="Nuvion NAD+ Booster - 2 Bottles"
                  className="max-h-48 w-auto object-contain"
                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                  onError={(e) => {
                    console.error('Erro ao carregar imagem:', e.currentTarget.src);
                  }}
                />
              </div>
              <p className="text-sm text-[#6B636D] mb-2">2 Bottles</p>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl text-gray-400 line-through">$118</span>
                <span className="text-4xl wellness-heading text-[#D75679]">$98</span>
              </div>
              <p className="text-sm font-semibold text-[#D75679]">$49/bottle</p>
              <p className="text-xs text-emerald-600 font-semibold mt-2">FREE SHIPPING</p>
              <p className="text-xs text-[#9B8FA3] mt-1">60-day supply</p>
            </div>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className="w-4 h-4 text-[#D75679] mt-0.5 flex-shrink-0" />
                <span>120 Capsules (2 Months)</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className="w-4 h-4 text-[#D75679] mt-0.5 flex-shrink-0" />
                <span>Premium Formula</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className="w-4 h-4 text-[#D75679] mt-0.5 flex-shrink-0" />
                <span>Free Digital Bonuses</span>
              </li>
            </ul>
            
            <a 
              href="https://nuvion.mycartpanda.com/checkout/204438584:1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full wellness-button py-3 px-6 inline-block text-center"
            >
              Select 2 Bottles
            </a>
          </motion.div>

          {/* 3 Bottles - BEST VALUE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`wellness-card p-6 relative border-4 border-${config.theme.primary} shadow-2xl transform md:scale-105`}
            style={{ borderColor: `var(--${config.theme.primary})` }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className={`${config.theme.badge} text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg whitespace-nowrap`}>
                BEST VALUE - DOCTOR RECOMMENDED
              </span>
            </div>
            
            <div className="text-center mb-6">
              <div className="mb-4 flex justify-center items-center min-h-[192px] bg-transparent">
                <img 
                  src="/images/product-3-bottles.png"
                  alt="Nuvion NAD+ Booster - 3 Bottles"
                  className="max-h-48 w-auto object-contain"
                  style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                  onError={(e) => {
                    console.error('Erro ao carregar imagem:', e.currentTarget.src);
                  }}
                />
              </div>
              <p className="text-sm text-[#6B636D] mb-2">3 Bottles</p>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl text-gray-400 line-through">$177</span>
                <span className={`text-5xl wellness-heading text-${config.theme.primary}`}>$117</span>
              </div>
              <p className={`text-sm font-semibold text-${config.theme.primary}`}>$39/bottle</p>
              <p className="text-xs text-emerald-600 font-semibold mt-2">FREE SHIPPING</p>
              <p className="text-xs text-[#9B8FA3] mt-1">90-day supply</p>
              
              <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-xs font-semibold text-amber-800">
                  Only $19 more than 2 bottles — get 50% more for just 19% extra!
                </p>
              </div>
            </div>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className={`w-4 h-4 text-${config.theme.primary} mt-0.5 flex-shrink-0`} />
                <span className="font-semibold">180 Capsules (3 Months Full Cycle)</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className={`w-4 h-4 text-${config.theme.primary} mt-0.5 flex-shrink-0`} />
                <span>Clinically Proven Timeline</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className={`w-4 h-4 text-${config.theme.primary} mt-0.5 flex-shrink-0`} />
                <span>All 6 Digital Bonuses ($360 Value)</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#58505A]">
                <Check className={`w-4 h-4 text-${config.theme.primary} mt-0.5 flex-shrink-0`} />
                <span className="font-semibold">Recommended for {config.protocol}</span>
              </li>
            </ul>
            
            <a 
              href="https://nuvion.mycartpanda.com/checkout/204438589:1"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg ${config.theme.badge} shadow-lg hover:shadow-xl transition-all inline-block text-center`}
            >
              Get 3 Bottles Now
            </a>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-12 text-sm text-[#6B636D]">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" />
            <span>90-Day Money Back</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-500" />
            <span>Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-500" />
            <span>50,000+ Happy Customers</span>
          </div>
        </div>
      </section>

      {/* BONUS STACK */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Gift className="w-5 h-5" />
              <span>LIMITED TIME OFFER</span>
            </div>
            <h2 className="text-3xl md:text-4xl wellness-heading mb-4">
              FREE Gifts When You Order 2+ Bottles
            </h2>
            <p className="text-xl text-[#D75679] font-semibold">
              Total Bonus Value: $360
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                title: 'Metabolic Acceleration Guide', 
                value: '$67', 
                gradient: 'from-purple-600 via-purple-500 to-pink-500',
                subtitle: 'Boost Your Metabolism',
                icon: '⚡'
              },
              { 
                title: 'Vascular Health Protocol', 
                value: '$59', 
                gradient: 'from-blue-600 via-indigo-500 to-blue-400',
                subtitle: 'Heart & Circulation',
                icon: '❤️'
              },
              { 
                title: 'Sleep Stabilization Method', 
                value: '$49', 
                gradient: 'from-teal-600 via-cyan-500 to-teal-400',
                subtitle: 'Restorative Sleep',
                icon: '🌙'
              },
              { 
                title: '20 Energy Hacks', 
                value: '$39', 
                gradient: 'from-amber-600 via-orange-500 to-amber-400',
                subtitle: 'Instant Energy Boost',
                icon: '💪'
              },
              { 
                title: 'Zero Water Retention Guide', 
                value: '$47', 
                gradient: 'from-emerald-600 via-teal-500 to-emerald-400',
                subtitle: 'Natural Detox',
                icon: '💧'
              },
              { 
                title: 'Glycemic Balance Blueprint', 
                value: '$99', 
                gradient: 'from-rose-600 via-pink-500 to-rose-400',
                subtitle: 'Blood Sugar Control',
                icon: '🍯'
              }
            ].map((bonus, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="wellness-card p-6"
              >
                {index === 0 ? (
                  // Real image for Bonus 1
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-1-metabolic-acceleration.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : index === 1 ? (
                  // Real image for Bonus 2
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-2-vascular-health.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : index === 2 ? (
                  // Real image for Bonus 3
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-3-sleep-stabilization.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : index === 3 ? (
                  // Real image for Bonus 4
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-4-20-energy-hacks.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : index === 4 ? (
                  // Real image for Bonus 5
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-5-zero-water-retention.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : index === 5 ? (
                  // Real image for Bonus 6
                  <div className="aspect-[3/4] rounded-lg mb-4 shadow-2xl relative overflow-hidden">
                    <img 
                      src="/images/bonus-6-glycemic-balance.png"
                      alt={bonus.title}
                      className="w-full h-full object-cover"
                      style={{ display: 'block' }}
                      onError={(e) => {
                        console.error('Erro ao carregar imagem do bônus:', e.currentTarget.src);
                      }}
                    />
                  </div>
                ) : (
                  // CSS design for other bonuses
                  <div className={`aspect-[3/4] bg-gradient-to-br ${bonus.gradient} rounded-lg mb-4 shadow-2xl relative overflow-hidden border-2 border-white/20`} style={{ 
                    background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2)'
                  }}>
                    {/* Decorative Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 left-0 w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                      }} />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col justify-between p-6 text-white">
                      {/* Top Section */}
                      <div>
                        <div className="text-5xl mb-3">{bonus.icon}</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest mb-2 opacity-90">E-BOOK</div>
                      </div>
                      
                      {/* Bottom Section */}
                      <div>
                        <h4 className="text-lg font-bold leading-tight mb-1 drop-shadow-lg" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                          {bonus.title.split(' ').slice(0, 2).join(' ')}
                        </h4>
                        <p className="text-xs opacity-90 font-medium mb-3">{bonus.subtitle}</p>
                        <div className="text-[9px] uppercase tracking-wider opacity-75">Digital Guide</div>
                      </div>
                    </div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                )}
                <h3 className="font-semibold text-[#2A2328] mb-2 text-sm">
                  Bonus #{index + 1}: {bonus.title}
                </h3>
                <p className="text-xs">
                  <span className="text-gray-400 line-through mr-2">Value: {bonus.value}</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF & GUARANTEE */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-16">
          <h2 className="text-3xl wellness-heading text-center mb-12">
            Real Results From Real Women
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Primeiro Depoimento em Vídeo - Vturb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="wellness-card p-1"
            >
              <div 
                ref={videoRef}
                className="relative aspect-[9/16] rounded-xl overflow-hidden bg-black"
              />
            </motion.div>

            {/* Segundo Depoimento em Vídeo - Vturb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="wellness-card p-1"
            >
              <div 
                ref={videoRef2}
                className="relative aspect-[9/16] rounded-xl overflow-hidden bg-black"
              />
            </motion.div>

            {/* Terceiro Depoimento em Vídeo - Vturb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="wellness-card p-1"
            >
              <div 
                ref={videoRef3}
                className="relative aspect-[9/16] rounded-xl overflow-hidden bg-black"
              />
            </motion.div>
          </div>
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="wellness-card p-8 md:p-12 text-center"
        >
          <div className="w-48 h-48 md:w-56 md:h-56 mx-auto mb-4 flex items-center justify-center">
            <Image 
              src="/images/90-day-guarantee-badge.png"
              alt="90 Day Money Back Guarantee"
              width={224}
              height={224}
              className="w-full h-full object-contain"
            />
          </div>
          
          <h3 className="text-2xl md:text-3xl wellness-heading mb-4">
            90-Day "Look Younger or Pay Nothing" Guarantee
          </h3>
          
          <p className="text-lg text-[#58505A] max-w-2xl mx-auto leading-relaxed">
            Try Nuvion for 90 days. If you don't see visible improvements in your energy, skin, and overall vitality, simply return the empty bottles for a full refund — no questions asked.
          </p>
          
          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-emerald-600 font-semibold">
            <Check className="w-5 h-5" />
            <span>Risk-Free Investment in Your Health</span>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl wellness-heading text-center mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {[
            {
              q: 'How long until I see results?',
              a: 'Most women notice improved energy within 7-14 days. Visible skin and body composition changes typically appear within 4-8 weeks. Full cellular transformation occurs over 90 days.'
            },
            {
              q: 'Is this safe to take with my medications?',
              a: 'Nuvion uses natural compounds (NR, Resveratrol, Quercetin) that are generally safe. However, always consult your doctor before starting any new supplement, especially if you\'re on prescription medications.'
            },
            {
              q: 'Why 3 bottles? Can I just buy one?',
              a: 'Cellular aging reversal requires consistent NAD+ elevation over 90 days to see meaningful, lasting results. One bottle provides only 30 days, which isn\'t enough time for full mitochondrial repair.'
            },
            {
              q: 'What if it doesn\'t work for me?',
              a: 'We offer a 90-day money-back guarantee. If you don\'t see results, return your empty bottles for a full refund — no questions asked.'
            },
            {
              q: 'How is this different from other NAD+ supplements?',
              a: 'Most NAD+ supplements use NAD+ directly (which breaks down in the stomach) or cheap precursors. Nuvion uses premium NR (the most bioavailable form) combined with Resveratrol and Quercetin for synergistic, triple-action cellular support.'
            }
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="wellness-card overflow-hidden"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-[#2A2328]">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#9B89C7] transition-transform ${
                    openFAQ === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openFAQ === index && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-[#58505A] leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-br from-[#D75679] to-[#9B89C7] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Reverse Your Cellular Age?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join 50,000+ women who have already started their transformation
          </p>
          <a href="#pricing">
            <button className="bg-white text-[#D75679] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-2xl">
              Choose Your Protocol Now
            </button>
          </a>
        </div>
      </section>
    </div>
  )
}

// ============================================
// MAIN EXPORT WITH SUSPENSE
// ============================================
export default function ResultsProtocolPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#D75679] border-t-transparent rounded-full mx-auto mb-6 animate-spin" />
          <h3 className="text-2xl wellness-heading mb-3">Loading...</h3>
        </div>
      </div>
    }>
      <ResultsProtocolContent />
    </Suspense>
  )
}

