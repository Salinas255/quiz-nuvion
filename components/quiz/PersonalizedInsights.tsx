// ============================================
// PERSONALIZED INSIGHTS COMPONENT - MEDICAL/CLINICAL
// ============================================
'use client'

import { motion } from 'framer-motion'
import { insightCategories } from '@/config/quizConfig'
import { useQuizStore } from '@/store/quizStore'
import { AlertCircle, TrendingUp, Activity, Brain, Heart, Shield } from 'lucide-react'

const categoryIcons: Record<string, any> = {
  'skin-aging': Shield,
  'daily-energy': Activity,
  'sleep-quality': Brain,
  'metabolism': TrendingUp,
  'recovery': Activity,
  'mental-clarity': Brain,
  'stress-mood': Heart,
}

const categoryColors: Record<string, { icon: string; text: string }> = {
  'skin-aging': {
    icon: 'bg-rose-500',
    text: 'text-rose-700',
  },
  'daily-energy': {
    icon: 'bg-amber-500',
    text: 'text-amber-700',
  },
  'sleep-quality': {
    icon: 'bg-indigo-500',
    text: 'text-indigo-700',
  },
  'metabolism': {
    icon: 'bg-emerald-500',
    text: 'text-emerald-700',
  },
  'recovery': {
    icon: 'bg-purple-500',
    text: 'text-purple-700',
  },
  'mental-clarity': {
    icon: 'bg-cyan-500',
    text: 'text-cyan-700',
  },
  'stress-mood': {
    icon: 'bg-pink-500',
    text: 'text-pink-700',
  },
}

export function PersonalizedInsights() {
  const { answers } = useQuizStore()

  // Get top 3 worst-performing categories (highest scores)
  const categoryScores = answers
    .filter(a => a.score > 0)
    .reduce((acc, answer) => {
      const key = answer.questionId
      if (!acc[key]) {
        acc[key] = { score: 0 }
      }
      acc[key].score += answer.score
      return acc
    }, {} as Record<string, { score: number }>)

  const topCategories = Object.entries(categoryScores)
    .sort(([, a], [, b]) => b.score - a.score)
    .slice(0, 3)
    .map(([category]) => category)

  if (topCategories.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 border border-[#E3E5E7] rounded-md flex items-center justify-center">
          <AlertCircle className="w-4 h-4 text-[#0F4C81]" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-[#111111] medical-heading">
            How your answers translate into Cellular Age
          </h3>
          <p className="text-sm md:text-base text-[#4A4A4A] mt-1 medical-body">
            Below you can see which areas of your life contributed the most to increasing your Cellular Age and why they matter so much for how fast or slowly you are aging.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {topCategories.map((category, index) => {
          const insight = insightCategories[category as keyof typeof insightCategories]
          if (!insight) return null

          const Icon = categoryIcons[category] || AlertCircle
              const colors = categoryColors[category] || categoryColors['daily-energy']

          return (
              <motion.div
              key={category}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.08, duration: 0.35 }}
              className="flex items-start gap-3 p-4 border border-[#E3E5E7] rounded-md bg-[#F6F7F9]"
            >
              <div className={`flex-shrink-0 w-10 h-10 ${colors.icon} rounded-md flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className={`font-semibold ${colors.text} mb-1 medical-heading`}>
                  {insight.title}
                </h4>
                <p className="text-[#4A4A4A] text-xs md:text-sm leading-relaxed medical-body">
                  {insight.insight}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
