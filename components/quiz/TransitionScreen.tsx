'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Sparkles } from 'lucide-react'

interface TransitionScreenProps {
  title: string
  message: string
  emoji: string
  onContinue: () => void
}

export default function TransitionScreen({ 
  title, 
  message, 
  emoji,
  onContinue 
}: TransitionScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl"
      >
        <div className="wellness-card px-8 py-12 md:px-12 md:py-16 text-center">
          {/* Emoji Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 0.2, 
              type: "spring", 
              stiffness: 200, 
              damping: 15 
            }}
            className="text-6xl md:text-7xl mb-6"
          >
            {emoji}
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-[#2A2328] mb-4 wellness-heading"
          >
            {title}
          </motion.h2>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-lg text-[#6B636D] mb-8 leading-relaxed max-w-xl mx-auto"
          >
            {message}
          </motion.p>

          {/* Continue Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onContinue}
            className="wellness-button inline-flex items-center gap-2"
          >
            <span>Continue</span>
            <CheckCircle2 className="w-5 h-5" />
          </motion.button>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center gap-3 mt-8"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              >
                <Sparkles className="w-4 h-4 text-[#D75679] opacity-40" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}


