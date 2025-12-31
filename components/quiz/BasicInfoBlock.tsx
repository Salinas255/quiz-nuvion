// ============================================
// BASIC INFO BLOCK - PREMIUM WELLNESS DESIGN
// ============================================
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuizStore } from '@/store/quizStore'
import { Sparkles, User, Calendar, ArrowRight } from 'lucide-react'

interface BasicInfoBlockProps {
  onComplete: () => void
  currentIndex: number
  totalQuestions: number
}

export function BasicInfoBlock({ onComplete, currentIndex, totalQuestions }: BasicInfoBlockProps) {
  const { setBasicInfo } = useQuizStore()
  const [age, setAge] = useState<number>(35)
  const [sex, setSex] = useState<'male' | 'female' | null>(null)
  const [errors, setErrors] = useState({ age: '', sex: '' })

  const handleSubmit = () => {
    const ageNum = age
    const newErrors = { age: '', sex: '' }
    
    if (!ageNum || ageNum < 18 || ageNum > 120) {
      newErrors.age = 'Please select a valid age (18-120)'
    }
    
    if (!sex) {
      newErrors.sex = 'Please select your biological sex'
    }
    
    setErrors(newErrors)
    
    if (!newErrors.age && !newErrors.sex && sex) {
      setBasicInfo(ageNum, sex)
      onComplete()
    }
  }

  const progress = ((currentIndex + 1) / totalQuestions) * 100

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            opacity: [0.03, 0.05, 0.03],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-gradient-radial from-purple-200 to-transparent blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl relative z-10"
      >
        {/* Elegant Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center text-sm mb-3">
            <span className="wellness-body text-[#6B636D] font-medium">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <span className="wellness-heading text-[#D75679]">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/40 backdrop-blur-sm rounded-full h-2 overflow-hidden border border-pink-100/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full wellness-progress"
            />
          </div>
        </div>

        {/* Form Card - Premium Glassmorphism */}
        <div className="wellness-card p-8 md:p-10">
          {/* Premium Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="wellness-badge inline-flex items-center gap-2 mb-6"
          >
            <Sparkles className="w-3 h-3" />
            <span>Basic Information</span>
          </motion.div>

          <h2 className="text-2xl md:text-3xl wellness-heading mb-3">
            Let's personalize your assessment
          </h2>
          <p className="wellness-body text-[#6B636D] mb-8 text-base">
            These details help us calculate your cellular age more accurately and provide insights tailored to your unique profile.
          </p>

          <div className="space-y-8">
            {/* Age Slider - Elegant & Interactive */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-semibold wellness-heading mb-3 flex items-center gap-2 text-[#2A2328]">
                <Calendar className="w-4 h-4 text-[#D75679]" />
                Your Age
              </label>
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-sm wellness-body text-[#6B636D]">Slide to select</span>
                <motion.span
                  key={age}
                  initial={{ scale: 1.1, color: '#D75679' }}
                  animate={{ scale: 1, color: '#2A2328' }}
                  transition={{ duration: 0.2 }}
                  className="text-4xl font-semibold wellness-heading"
                >
                  {age}
                  <span className="text-base font-normal text-[#9B8FA3] ml-1">years</span>
                </motion.span>
              </div>
              
              {/* Custom Styled Range Input */}
              <div className="relative">
                <input
                  type="range"
                  min={18}
                  max={90}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-3 rounded-full appearance-none cursor-pointer
                    bg-gradient-to-r from-pink-100 via-purple-100 to-pink-100
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-6
                    [&::-webkit-slider-thumb]:h-6
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-gradient-to-br
                    [&::-webkit-slider-thumb]:from-[#D75679]
                    [&::-webkit-slider-thumb]:to-[#C54968]
                    [&::-webkit-slider-thumb]:shadow-lg
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:transition-all
                    [&::-webkit-slider-thumb]:hover:scale-110
                    [&::-moz-range-thumb]:w-6
                    [&::-moz-range-thumb]:h-6
                    [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:bg-gradient-to-br
                    [&::-moz-range-thumb]:from-[#D75679]
                    [&::-moz-range-thumb]:to-[#C54968]
                    [&::-moz-range-thumb]:shadow-lg
                    [&::-moz-range-thumb]:cursor-pointer
                    [&::-moz-range-thumb]:border-0
                    [&::-moz-range-thumb]:transition-all
                    [&::-moz-range-thumb]:hover:scale-110"
                />
                {/* Range Markers */}
                <div className="flex justify-between mt-2 text-xs text-[#9B8FA3]">
                  <span>18</span>
                  <span>90</span>
                </div>
              </div>
              
              {errors.age && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-sm text-rose-600 flex items-center gap-1.5"
                >
                  <span>⚠</span> {errors.age}
                </motion.p>
              )}
            </motion.div>

            {/* Sex Selection - Premium Cards */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-semibold wellness-heading mb-3 flex items-center gap-2 text-[#2A2328]">
                <User className="w-4 h-4 text-[#D75679]" />
                Biological Sex
              </label>
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSex('male')}
                  className={`relative p-5 rounded-xl border-2 transition-all duration-300 ${
                    sex === 'male'
                      ? 'border-[#9B89C7] bg-gradient-to-br from-purple-50 to-violet-50 shadow-lg'
                      : 'border-pink-100/50 bg-white/60 hover:border-pink-200 hover:bg-white/80'
                  }`}
                >
                  {sex === 'male' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gradient-to-br from-[#9B89C7] to-[#8A78B6] flex items-center justify-center"
                    >
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </motion.div>
                  )}
                  <span className={`font-semibold text-base wellness-heading ${
                    sex === 'male' ? 'text-[#2A2328]' : 'text-[#6B636D]'
                  }`}>
                    Male
                  </span>
                </motion.button>
                
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSex('female')}
                  className={`relative p-5 rounded-xl border-2 transition-all duration-300 ${
                    sex === 'female'
                      ? 'border-[#D75679] bg-gradient-to-br from-rose-50 to-pink-50 shadow-lg'
                      : 'border-pink-100/50 bg-white/60 hover:border-pink-200 hover:bg-white/80'
                  }`}
                >
                  {sex === 'female' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gradient-to-br from-[#D75679] to-[#C54968] flex items-center justify-center"
                    >
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </motion.div>
                  )}
                  <span className={`font-semibold text-base wellness-heading ${
                    sex === 'female' ? 'text-[#2A2328]' : 'text-[#6B636D]'
                  }`}>
                    Female
                  </span>
                </motion.button>
              </div>
              {errors.sex && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-sm text-rose-600 flex items-center gap-1.5"
                >
                  <span>⚠</span> {errors.sex}
                </motion.p>
              )}
            </motion.div>

            {/* Premium Submit Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="wellness-button w-full mt-6 inline-flex items-center justify-center gap-3 group"
            >
              <span className="text-base">Continue to Results</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
