// ============================================
// QUESTION BLOCK - PREMIUM WELLNESS DESIGN (REWRITTEN)
// ============================================
'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { QuestionBlock as QuestionBlockType } from '@/config/quizConfig'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

interface QuestionBlockProps {
  question: QuestionBlockType
  onAnswer: (score: number, answer: string, feedback: { title: string; message: string }) => void
  currentIndex: number
  totalQuestions: number
  goBackQuestion?: () => void
}

// Questions that should show feedback (intercalated, focusing on main health questions)
const QUESTIONS_WITH_FEEDBACK = [
  'skin-aging',      // Q1 - First impression, important
  'daily-energy',    // Q2 - Important
  'sleep-quality',   // Q3 - Important
  'metabolism',      // Q4 - Important
  'recovery',        // Q5 - Important
  'mental-clarity',  // Q6 - Important
  'stress-mood',     // Q7 - Important
]

export function QuestionBlock({ question, onAnswer, currentIndex, totalQuestions, goBackQuestion }: QuestionBlockProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const autoAdvanceTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const onAnswerRef = useRef(onAnswer)
  
  // Keep ref updated with latest onAnswer callback
  useEffect(() => {
    onAnswerRef.current = onAnswer
  }, [onAnswer])

  // Check if any answer has an image
  const hasImages = question.answers.some(answer => answer.image?.src)
  
  // Check if this question should show feedback
  const shouldShowFeedback = QUESTIONS_WITH_FEEDBACK.includes(question.id)

  // Cleanup timeout on unmount or when question changes
  useEffect(() => {
    return () => {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current)
      }
    }
  }, [currentIndex])

  const handleAnswerClick = (index: number) => {
    // Prevent clicks only during final processing (when submitting)
    if (isProcessing && showFeedback) return
    
    // Clear any pending auto-advance timeout
    if (autoAdvanceTimeoutRef.current) {
      clearTimeout(autoAdvanceTimeoutRef.current)
      autoAdvanceTimeoutRef.current = null
    }
    
    // Allow changing selection before confirming
    setSelectedAnswer(index)
    
    if (shouldShowFeedback) {
      // Show feedback for important questions
      setShowFeedback(true)
      setIsProcessing(false) // Reset processing to allow selection changes
    }
    // For questions without feedback, auto-advance is handled by useEffect
  }

  // Handle auto-advance for questions without feedback
  useEffect(() => {
    if (!shouldShowFeedback && selectedAnswer !== null && !isProcessing) {
      // Clear any existing timeout
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current)
      }
      
      // Set up auto-advance timeout
      autoAdvanceTimeoutRef.current = setTimeout(() => {
        const answer = question.answers[selectedAnswer]
        // Use queueMicrotask to ensure this happens after render cycle
        // This prevents the "Cannot update component during render" error
        queueMicrotask(() => {
          onAnswerRef.current(answer.score, answer.label, answer.feedback)
        })
        setSelectedAnswer(null)
        autoAdvanceTimeoutRef.current = null
      }, 800)
      
      return () => {
        if (autoAdvanceTimeoutRef.current) {
          clearTimeout(autoAdvanceTimeoutRef.current)
        }
      }
    }
  }, [selectedAnswer, shouldShowFeedback, isProcessing, question.answers])

  const handleContinue = () => {
    if (selectedAnswer !== null && !isProcessing) {
      setIsProcessing(true) // Block further changes during submission
      const answer = question.answers[selectedAnswer]
      onAnswer(answer.score, answer.label, answer.feedback)
      setSelectedAnswer(null)
      setShowFeedback(false)
      setIsProcessing(false)
    }
  }

  const progress = ((currentIndex + 1) / totalQuestions) * 100

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50/30 via-white to-purple-50/30 px-4 py-8 md:py-12">
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-3xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-semibold text-gray-900">
              Question {currentIndex + 1} of {totalQuestions}
            </p>
            <p className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </p>
          </div>
          <div className="w-full bg-pink-100 rounded-full h-2.5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-pink-100 shadow-xl px-6 md:px-10 py-8 md:py-10 space-y-6">
          {/* Back Button */}
          {currentIndex > 0 && goBackQuestion && (
            <button
              onClick={goBackQuestion}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-pink-600 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Question</span>
            </button>
          )}

          {/* Question Text */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
              {question.category}
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-relaxed">
              {question.question}
            </h2>
          </div>

          {/* Answer Options Grid */}
          {/* If has images: 2 cols on mobile, 2 cols on desktop */}
          {/* If no images: 1 col on mobile, 2 cols on desktop */}
          <div className={`grid gap-3 md:gap-4 pt-4 ${
            hasImages 
              ? 'grid-cols-2 sm:grid-cols-2' // 2x2 grid on mobile when has images
              : 'grid-cols-1 sm:grid-cols-2'   // List on mobile when no images
          }`}>
            {question.answers.map((answer, index) => (
              <motion.button
                key={index}
                onClick={() => handleAnswerClick(index)}
                disabled={isProcessing && showFeedback}
                whileHover={{ scale: (isProcessing && showFeedback) ? 1 : 1.02 }}
                whileTap={{ scale: (isProcessing && showFeedback) ? 1 : 0.98 }}
                className={`relative rounded-xl border-2 transition-all duration-200 overflow-hidden ${
                  selectedAnswer === index
                    ? 'border-pink-500 bg-pink-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-pink-300 hover:shadow-md'
                } ${(isProcessing && showFeedback) && selectedAnswer !== index ? 'opacity-40' : ''}`}
              >
                {/* Checkmark */}
                {selectedAnswer === index && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-md z-10"
                  >
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </motion.div>
                )}

                {/* Image */}
                {answer.image?.src && (
                  <div className="relative w-full h-32 bg-gradient-to-br from-pink-50 to-purple-50">
                    <Image
                      src={answer.image.src}
                      alt={answer.image.alt || answer.label}
                      width={400}
                      height={128}
                      className="w-full h-full object-cover"
                      priority={index < 2}
                    />
                  </div>
                )}

                {/* Label */}
                <div className={`p-4 ${!answer.image?.src ? 'py-6' : ''}`}>
                  <p className={`text-sm font-medium text-gray-800 text-center leading-snug ${
                    selectedAnswer === index ? 'font-semibold' : ''
                  }`}>
                    {answer.label}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feedback Section - Only for selected questions */}
          <AnimatePresence>
            {showFeedback && selectedAnswer !== null && (
              <>
                {/* Feedback */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200"
                >
                  <p className="font-semibold text-sm text-blue-900 mb-2">
                    {question.answers[selectedAnswer].feedback.title}
                  </p>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {question.answers[selectedAnswer].feedback.message}
                  </p>
                </motion.div>

                {/* Continue Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center mt-6"
                >
                  <button
                    onClick={handleContinue}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <span>Continue Assessment</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
