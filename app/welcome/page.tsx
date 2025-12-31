// ============================================
// SCREEN 1 - WELCOME PAGE (ULTRA PREMIUM DESIGN)
// ============================================
'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { welcomeConfig } from '@/config/quizConfig'
import { useQuizStore } from '@/store/quizStore'
import { usePageTracking, useAnalytics } from '@/lib/useAnalytics'
import { ArrowRight, Sparkles, Clock, Activity, Target } from 'lucide-react'

export default function WelcomePage() {
  usePageTracking() // Track page view
  const router = useRouter()
  const { startQuiz } = useQuizStore()
  const { trackCTAClick } = useAnalytics()

  const handleStart = () => {
    trackCTAClick('Start Quiz - Welcome Page', '/welcome')
    startQuiz()
    router.push('/quiz')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden bg-gradient-to-br from-white via-pink-50/20 to-purple-50/30">
      {/* Sophisticated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'linear-gradient(#D75679 1px, transparent 1px), linear-gradient(90deg, #D75679 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Ambient Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.02, 0.04, 0.02],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-gradient-radial from-pink-300/40 via-pink-200/20 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.15, 1, 1.15],
            opacity: [0.025, 0.05, 0.025],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-radial from-purple-300/40 via-purple-200/20 to-transparent blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl relative z-10"
      >
        {/* Main Content Card - Ultra Premium Glassmorphism */}
        <div className="relative">
          {/* Glow Effect Behind Card */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-200/30 via-purple-200/20 to-rose-200/30 blur-3xl -z-10 scale-95" />
          
          <div className="bg-white/95 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-3xl px-10 py-16 md:px-16 md:py-20 text-center">
            {/* Premium Badge - Refined */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 mb-10 rounded-full bg-gradient-to-r from-pink-50/80 to-purple-50/80 border border-pink-200/60 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#D75679]" strokeWidth={2} />
              <span className="text-xs font-semibold tracking-wide text-[#D75679] uppercase">Clinical Assessment</span>
            </motion.div>

            {/* Title - Sophisticated Typography */}
            <motion.h1
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #D75679 45%, #9B89C7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Discover Your
              <br />
              <span className="inline-block mt-2">Cellular Age</span>
            </motion.h1>

            {/* Description - Elegant & Spacious */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg md:text-xl leading-relaxed text-[#58505A] mb-14 max-w-2xl mx-auto font-light tracking-wide"
            >
              A 60-second science-backed assessment that reveals how fast your body is truly aging — and what to do about it.
            </motion.p>

            {/* Benefits - Premium Cards with Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-5 mb-14 max-w-lg mx-auto"
            >
              {[
                {
                  icon: Clock,
                  title: 'Your Cellular Age Score',
                  description: 'Precise biological aging assessment',
                  gradient: 'from-pink-500/10 to-rose-500/10',
                  iconBg: 'from-pink-100 to-rose-100',
                  iconColor: 'text-[#D75679]'
                },
                {
                  icon: Activity,
                  title: '7-Domain Health Analysis',
                  description: 'Personalized cellular breakdown',
                  gradient: 'from-purple-500/10 to-violet-500/10',
                  iconBg: 'from-purple-100 to-violet-100',
                  iconColor: 'text-[#9B89C7]'
                },
                {
                  icon: Target,
                  title: 'Custom Anti-Aging Protocol',
                  description: 'Tailored to your unique profile',
                  gradient: 'from-rose-500/10 to-orange-500/10',
                  iconBg: 'from-rose-100 to-orange-100',
                  iconColor: 'text-[#D75679]'
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + (index * 0.1), duration: 0.5 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className={`flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r ${benefit.gradient} border border-white/40 backdrop-blur-sm transition-all duration-300 hover:shadow-lg`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.iconBg} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <benefit.icon className={`w-7 h-7 ${benefit.iconColor}`} strokeWidth={2} />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-[#2A2328] text-base mb-0.5">{benefit.title}</p>
                    <p className="text-sm text-[#6B636D] font-light">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Ultra Premium CTA Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleStart}
              className="group relative inline-flex items-center gap-3 px-12 py-6 text-xl font-semibold text-white rounded-2xl bg-gradient-to-r from-[#D75679] to-[#9B89C7] shadow-[0_8px_24px_rgba(215,86,121,0.35)] hover:shadow-[0_12px_32px_rgba(215,86,121,0.45)] transition-all duration-300"
            >
              <span>Begin Assessment</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" strokeWidth={2.5} />
              
              {/* Shine Effect */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <motion.div
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 1
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
              </div>
            </motion.button>

            {/* Trust Indicator - Minimalist */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="flex items-center justify-center gap-2 text-sm text-[#9B8FA3] mt-10 font-light"
            >
              <Clock className="w-4 h-4" strokeWidth={2} />
              <span className="tracking-wide">Takes less than 60 seconds</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
