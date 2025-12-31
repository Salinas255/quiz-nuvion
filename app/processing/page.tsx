// ============================================
// SCREEN 3 - PROCESSING SCREEN (PREMIUM WELLNESS DESIGN)
// ============================================
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { processingConfig } from '@/config/quizConfig'
import { usePageTracking, useAnalytics } from '@/lib/useAnalytics'
import { useQuizStore } from '@/store/quizStore'
import { Sparkles } from 'lucide-react'

export default function ProcessingPage() {
  usePageTracking() // Track page view
  const router = useRouter()
  const { trackQuizComplete } = useAnalytics()
  const { cellularAge, resultCategory } = useQuizStore()
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => {
        if (prev < processingConfig.messages.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, processingConfig.duration)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => {
            // Track quiz completion
            if (cellularAge && resultCategory) {
              trackQuizComplete(cellularAge, resultCategory)
            }
            router.push('/results-sales')
          }, 500)
          return 100
        }
        return prev + 2
      })
    }, processingConfig.duration / 50)

    return () => {
      clearInterval(messageInterval)
      clearInterval(progressInterval)
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient background animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.04, 0.08, 0.04],
            rotate: [0, 90, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-pink-200 via-purple-200 to-transparent blur-3xl"
        />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="wellness-card p-10 md:p-12">
          {/* Premium Badge with Animation */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="wellness-badge inline-flex items-center gap-2 mb-8 mx-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Analyzing Assessment</span>
          </motion.div>

          {/* Elegant Heading */}
          <h2 className="text-2xl md:text-3xl wellness-heading mb-4 text-center">
            Calculating Your Cellular Age
          </h2>
          <p className="text-base wellness-body text-[#6B636D] mb-10 text-center max-w-lg mx-auto">
            We're analyzing your responses to estimate your cellular vitality and identify the key areas influencing how your body ages.
          </p>

          {/* Animated Icon - Premium Pulse */}
          <motion.div className="flex justify-center mb-10">
            <div className="relative">
              {/* Outer pulsing rings */}
              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 0, 0.4]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-300 to-purple-300"
              />
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.3
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-300 to-pink-300"
              />
              
              {/* Center icon */}
              <motion.div
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#D75679] to-[#9B89C7] flex items-center justify-center shadow-2xl"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Messages - Elegant Fade */}
          <div className="min-h-[60px] mb-8">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentMessageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-base md:text-lg wellness-body text-center text-[#58505A]"
              >
                {processingConfig.messages[currentMessageIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Premium Progress Bar */}
          <div className="w-full">
            <div className="w-full bg-gradient-to-r from-pink-100/40 via-purple-100/40 to-pink-100/40 rounded-full h-3 mb-3 overflow-hidden border border-pink-100/50 backdrop-blur-sm">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full wellness-progress relative"
              >
                <motion.div
                  animate={{
                    x: ['-100%', '200%']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              </motion.div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="wellness-body text-[#9B8FA3]">Processing responses</span>
              <span className="wellness-heading text-[#D75679]">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
