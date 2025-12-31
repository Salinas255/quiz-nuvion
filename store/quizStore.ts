// ============================================
// QUIZ STORE - STATE MANAGEMENT
// ============================================
import { create } from 'zustand'
import { scoringConfig } from '@/config/quizConfig'

interface QuizAnswer {
  questionId: string
  score: number
  answer?: string
  category?: string
}

interface QuizState {
  // Current progress
  currentScreen: 'welcome' | 'quiz' | 'processing' | 'results' | 'recommendation'
  currentQuestionIndex: number
  
  // User data
  chronologicalAge: number | null
  biologicalSex: 'male' | 'female' | null
  answers: QuizAnswer[]
  
  // Calculated results
  totalScore: number
  cellularAge: number | null
  ageDifference: number | null
  resultCategory: 'optimal' | 'moderate' | 'high' | 'veryHigh' | null
  
  // Actions
  startQuiz: () => void
  answerQuestion: (questionId: string, score: number, answer?: string, category?: string) => void
  goBackQuestion: () => void
  setBasicInfo: (age: number, sex: 'male' | 'female') => void
  calculateResults: () => void
  goToScreen: (screen: QuizState['currentScreen']) => void
  resetQuiz: () => void
}

const initialState: Omit<QuizState, 'startQuiz' | 'answerQuestion' | 'goBackQuestion' | 'setBasicInfo' | 'calculateResults' | 'goToScreen' | 'resetQuiz'> = {
  currentScreen: 'welcome',
  currentQuestionIndex: 0,
  chronologicalAge: null,
  biologicalSex: null,
  answers: [],
  totalScore: 0,
  cellularAge: null,
  ageDifference: null,
  resultCategory: null,
}

export const useQuizStore = create<QuizState>((set, get) => ({
  ...initialState,
  
  startQuiz: () => {
    set({ currentScreen: 'quiz', currentQuestionIndex: 0, answers: [] })
  },
  
  answerQuestion: (questionId: string, score: number, answer?: string, category?: string) => {
    const { answers, currentQuestionIndex } = get()
    const newAnswers = [...answers.filter(a => a.questionId !== questionId)]
    newAnswers.push({ questionId, score, answer, category })
    
    set({ 
      answers: newAnswers,
      currentQuestionIndex: currentQuestionIndex + 1,
    })
  },
  
  goBackQuestion: () => {
    const { currentQuestionIndex } = get()
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 })
    }
  },
  
  setBasicInfo: (age: number, sex: 'male' | 'female') => {
    set({ chronologicalAge: age, biologicalSex: sex })
  },
  
  calculateResults: () => {
    const { answers, chronologicalAge } = get()
    
    if (!chronologicalAge) return
    
    // Calculate total score
    const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0)
    
    // Calculate cellular age using editable formula
    // Formula: cellularAge = chronologicalAge + (totalScore * multiplier)
    const cellularAge = chronologicalAge + (totalScore * scoringConfig.ageMultiplier)
    const ageDifference = Math.round(cellularAge - chronologicalAge)
    
    // Determine result category based on ageDifference (more accurate than score alone)
    // This ensures consistency with the segment configuration
    let resultCategory: 'optimal' | 'moderate' | 'high' | 'veryHigh'
    if (ageDifference <= 3) {
      resultCategory = 'optimal'
    } else if (ageDifference <= 8) {
      resultCategory = 'moderate'
    } else if (ageDifference <= 15) {
      resultCategory = 'high'
    } else {
      resultCategory = 'veryHigh'
    }
    
    set({
      totalScore,
      cellularAge: Math.round(cellularAge),
      ageDifference,
      resultCategory,
    })
  },
  
  goToScreen: (screen) => {
    set({ currentScreen: screen })
  },
  
  resetQuiz: () => {
    set(initialState)
  },
}))

