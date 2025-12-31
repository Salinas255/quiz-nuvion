// ============================================
// RESULT WIDGET - MEDICAL/CLINICAL DESIGN
// ============================================
'use client'

import { resultsConfig } from '@/config/quizConfig'
import { TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react'

interface ResultWidgetProps {
  chronologicalAge: number
  cellularAge: number
  ageDifference: number
  resultCategory: 'optimal' | 'moderate' | 'high' | 'veryHigh'
  totalScore: number
}

export function ResultWidget({
  chronologicalAge,
  cellularAge,
  ageDifference,
  resultCategory,
  totalScore,
}: ResultWidgetProps) {
  const message = resultsConfig.messages[resultCategory]
  const resultText = message.result.replace('{years}', Math.abs(ageDifference).toString())

  // Simple neutral colors per category (no gradients in layout)
  const colors = {
    optimal: {
      icon: CheckCircle2,
      iconColor: 'text-[#0F4C81]',
    },
    moderate: {
      icon: AlertCircle,
      iconColor: 'text-[#0F4C81]',
    },
    high: {
      icon: TrendingUp,
      iconColor: 'text-[#B34700]',
    },
    veryHigh: {
      icon: TrendingUp,
      iconColor: 'text-[#B00020]',
    },
  }

  const colorScheme = colors[resultCategory]
  const Icon = colorScheme.icon

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-[#111111] medical-heading">
            Cellular Age Assessment
          </h1>
          <p className="text-xs md:text-sm text-[#4A4A4A] mt-1">
            Estimated age based on your reported symptoms and functional markers.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
          <Icon className={`w-4 h-4 ${colorScheme.iconColor}`} />
          <span className="font-medium capitalize">{resultCategory}</span>
        </div>
      </div>

      <div className="flex items-baseline gap-4 mt-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-[#4A4A4A] mb-1">Cellular age</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-semibold text-[#111111] medical-heading">
              {cellularAge}
            </span>
            <span className="text-sm text-[#4A4A4A]">years</span>
          </div>
        </div>
        <div className="border-l border-[#E3E5E7] pl-4">
          <p className="text-xs uppercase tracking-wide text-[#4A4A4A] mb-1">Chronological age</p>
          <p className="text-base text-[#111111] font-medium">
            {chronologicalAge} years
          </p>
          {ageDifference !== 0 && (
            <p className="text-sm text-[#4A4A4A] mt-1">
              {resultText}
            </p>
          )}
        </div>
      </div>

      <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed medical-body mt-2">
        {message.description}
      </p>
    </div>
  )
}
