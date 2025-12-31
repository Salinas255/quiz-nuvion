// ============================================
// SCREEN 2 - QUIZ QUESTIONS (WITH TESTIMONIALS)
// ============================================
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { quizQuestions, testimonialsByCategory, transitionScreens, loadingMessages } from '@/config/quizConfig'
import { useQuizStore } from '@/store/quizStore'
import { usePageTracking, useAnalytics } from '@/lib/useAnalytics'
import { QuestionBlock } from '@/components/quiz/QuestionBlock'
import { BasicInfoBlock } from '@/components/quiz/BasicInfoBlock'
import { TestimonialBlock, Testimonial } from '@/components/quiz/TestimonialBlock'
import TransitionScreen from '@/components/quiz/TransitionScreen'
import LoadingScreen from '@/components/quiz/LoadingScreen'

export default function QuizPage() {
  usePageTracking() // Track page view
  const router = useRouter()
  const { trackQuizStart, trackQuestionAnswer } = useAnalytics()
  const { 
    currentQuestionIndex, 
    answerQuestion, 
    chronologicalAge,
    answers,
    calculateResults,
    goToScreen,
    goBackQuestion,
  } = useQuizStore()

  const [isBasicInfo, setIsBasicInfo] = useState(false)
  const [showTestimonial, setShowTestimonial] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState<Testimonial | null>(null)
  const [pendingTestimonial, setPendingTestimonial] = useState<number | null>(null)
  const [showTransition, setShowTransition] = useState(false)
  const [transitionData, setTransitionData] = useState<any>(null)
  const [showLoading, setShowLoading] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState('')

  // Filter out basic-info question and handle it separately
  const regularQuestions = quizQuestions.filter(q => q.id !== 'basic-info')
  const totalQuestions = regularQuestions.length + 1 // +1 for basic info

  // Questions after which to show testimonials (0-indexed)
  const testimonialAfterQuestions = [1, 3, 5] // After Q2, Q4, Q6
  
  // Questions after which to show transitions (0-indexed)
  const transitionAfterQuestions = [2, 4, 6] // After Q3, Q5, Q7

  const selectTestimonial = (questionIndex: number): Testimonial | null => {
    // Get the previous question's category and score
    // questionIndex is the current question (0-indexed), so previous is questionIndex - 1
    if (questionIndex < 1 || answers.length === 0) return null
    
    const previousAnswer = answers[questionIndex - 1]
    if (!previousAnswer || !previousAnswer.category) return null

    const category = previousAnswer.category as keyof typeof testimonialsByCategory
    const categoryTestimonials = testimonialsByCategory[category]

    if (!categoryTestimonials) return null

    // Select high or moderate testimonial based on score
    const severity = previousAnswer.score >= 5 ? 'high' : 'moderate'
    const testimonial = categoryTestimonials[severity] || categoryTestimonials.moderate
    return testimonial || null
  }

  useEffect(() => {
    // Track quiz start on first question
    if (currentQuestionIndex === 0 && answers.length === 0) {
      trackQuizStart()
    }
    
    // Check if we're on the basic info question (last question)
    if (currentQuestionIndex >= regularQuestions.length) {
      setIsBasicInfo(true)
      setShowTestimonial(false)
    } else {
      setIsBasicInfo(false)
    }

    // Check if we need to show a testimonial after a question was answered
    if (pendingTestimonial !== null && answers.length > pendingTestimonial) {
      try {
        const testimonial = selectTestimonial(pendingTestimonial + 1)
        if (testimonial) {
          setCurrentTestimonial(testimonial)
          setShowTestimonial(true)
          setPendingTestimonial(null)
        } else {
          setPendingTestimonial(null)
        }
      } catch (error) {
        console.error('Error selecting testimonial:', error)
        setPendingTestimonial(null)
      }
    }
  }, [currentQuestionIndex, regularQuestions.length, answers, pendingTestimonial])

  const handleAnswer = (score: number, answer: string, feedback: { title: string; message: string }) => {
    const currentQuestion = regularQuestions[currentQuestionIndex]
    if (currentQuestion) {
      // Track analytics
      trackQuestionAnswer(currentQuestion.id, answer, score)
      
      // Answer the question first (this increments currentQuestionIndex)
      answerQuestion(currentQuestion.id, score, answer, currentQuestion.category)
      
      // Check if we should show a loading screen briefly
      const shouldShowLoading = currentQuestionIndex % 3 === 0 && currentQuestionIndex > 0
      if (shouldShowLoading) {
        setShowLoading(true)
        const messages = [loadingMessages.analyzing, loadingMessages.calculating, loadingMessages.preparing]
        setLoadingMessage(messages[Math.floor(Math.random() * messages.length)])
        
        // Hide loading after 1.5 seconds
        setTimeout(() => {
          setShowLoading(false)
          checkForTestimonialOrTransition()
        }, 1500)
      } else {
        checkForTestimonialOrTransition()
      }
    }
  }

  const checkForTestimonialOrTransition = () => {
    const idx = currentQuestionIndex
    
    // Check if we should show a testimonial after this question
    if (testimonialAfterQuestions.includes(idx)) {
      setPendingTestimonial(idx)
    }
    // Check if we should show a transition after this question
    else if (transitionAfterQuestions.includes(idx)) {
      let transitionKey: keyof typeof transitionScreens
      if (idx === 2) transitionKey = 'afterQuestion2'
      else if (idx === 4) transitionKey = 'afterQuestion4'
      else transitionKey = 'afterQuestion6'
      
      setTransitionData(transitionScreens[transitionKey])
      setShowTransition(true)
    }
  }

  const handleTransitionContinue = () => {
    setShowTransition(false)
    setTransitionData(null)
  }

  const handleTestimonialContinue = () => {
    setShowTestimonial(false)
    setCurrentTestimonial(null)
    
    // Move to next question or basic info
    if (currentQuestionIndex < regularQuestions.length - 1) {
      // Already moved to next question via answerQuestion
    } else {
      setIsBasicInfo(true)
    }
  }

  const handleBasicInfoComplete = () => {
    // Calculate results and move to processing
    calculateResults()
    router.push('/processing')
  }

  // Show loading screen if active
  if (showLoading) {
    return <LoadingScreen message={loadingMessage} />
  }

  // Show transition screen if active
  if (showTransition && transitionData) {
    return (
      <TransitionScreen
        title={transitionData.title}
        message={transitionData.message}
        emoji={transitionData.emoji}
        onContinue={handleTransitionContinue}
      />
    )
  }

  // Show testimonial if active
  if (showTestimonial && currentTestimonial) {
    return (
      <TestimonialBlock
        testimonial={currentTestimonial}
        onContinue={handleTestimonialContinue}
      />
    )
  }

  // Show basic info if it's the last question
  if (isBasicInfo || currentQuestionIndex >= regularQuestions.length) {
    return (
      <BasicInfoBlock
        onComplete={handleBasicInfoComplete}
        currentIndex={currentQuestionIndex}
        totalQuestions={totalQuestions}
      />
    )
  }

  // Show regular question
  const currentQuestion = regularQuestions[currentQuestionIndex]

  if (!currentQuestion) {
    return null
  }

  return (
    <QuestionBlock
      question={currentQuestion}
      onAnswer={handleAnswer}
      currentIndex={currentQuestionIndex}
      totalQuestions={totalQuestions}
      goBackQuestion={goBackQuestion}
    />
  )
}
