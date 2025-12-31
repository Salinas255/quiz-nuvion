'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAnalyticsStore, type Session, type FunnelMetrics } from '@/store/analyticsStore'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Target, 
  AlertTriangle,
  CheckCircle,
  Activity,
  BarChart3,
  Download,
  RefreshCw,
  Eye,
  MousePointerClick,
  ArrowRight,
  Zap
} from 'lucide-react'
import Link from 'next/link'

export default function DevDashboardPage() {
  const { getMetrics, getSessions, clearAnalytics } = useAnalyticsStore()
  const [metrics, setMetrics] = useState<FunnelMetrics | null>(null)
  const [sessions, setSessions] = useState<Session[]>([])
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [viewMode, setViewMode] = useState<'simple' | 'detailed'>('simple')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setMetrics(getMetrics())
    setSessions(getSessions(50)) // Last 50 sessions
  }

  const handleClearData = () => {
    if (confirm('Tem certeza que deseja limpar todos os dados de analytics? Esta ação não pode ser desfeita.')) {
      clearAnalytics()
      loadData()
    }
  }

  const exportData = () => {
    const data = {
      metrics,
      sessions,
      exportedAt: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analytics_${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Calculate funnel steps conversion
  const funnelSteps = metrics ? [
    { name: 'Welcome', page: '/welcome', count: metrics.pageViews['/welcome'] || 0 },
    { name: 'Quiz', page: '/quiz', count: metrics.pageViews['/quiz'] || 0 },
    { name: 'Processing', page: '/processing', count: metrics.pageViews['/processing'] || 0 },
    { name: 'Results', page: '/results-sales', count: metrics.pageViews['/results-sales'] || 0 },
    { name: 'Protocol', page: '/results-protocol', count: metrics.pageViews['/results-protocol'] || 0 },
  ] : []

  const maxCount = Math.max(...funnelSteps.map(s => s.count), 1)

  // Detailed funnel with individual questions
  const getDetailedFunnel = (): Array<{
    name: string
    page: string
    type: 'page' | 'question'
    questionId?: string
    count: number
  }> => {
    if (!metrics) return []
    
    type StepType = {
      name: string
      page: string
      type: 'page' | 'question'
      questionId?: string
    }
    
    const steps: StepType[] = [
      { name: 'Welcome Page', page: '/welcome', type: 'page' }
    ]

    // Add each quiz question
    const questionIds = [
      'skin-aging',
      'daily-energy', 
      'sleep-quality',
      'metabolism',
      'recovery',
      'mental-clarity',
      'stress-mood',
      'inflammation',
      'digestion',
      'hormones',
      'basic-info'
    ]

    questionIds.forEach((qId, index) => {
      steps.push({
        name: `Q${index + 1}: ${qId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}`,
        page: `/quiz`,
        type: 'question',
        questionId: qId
      })
    })

    // Add remaining pages
    steps.push(
      { name: 'Processing', page: '/processing', type: 'page' },
      { name: 'Results - Sales', page: '/results-sales', type: 'page' },
      { name: 'Results - Protocol', page: '/results-protocol', type: 'page' }
    )

    // Calculate counts for each step
    return steps.map(step => {
      let count = 0
      
      if (step.type === 'page') {
        count = metrics.pageViews[step.page] || 0
      } else if (step.type === 'question') {
        // Count sessions that answered this question
        count = sessions.filter(s => 
          s.quizAnswers && Object.keys(s.quizAnswers).includes(step.questionId!)
        ).length
      }

      return { ...step, count }
    })
  }

  const detailedSteps = getDetailedFunnel()
  const maxDetailedCount = Math.max(...detailedSteps.map(s => s.count), 1)

  // Question drop-off analysis
  const getQuestionDropOff = () => {
    const questionIds = [
      'skin-aging', 'daily-energy', 'sleep-quality', 'metabolism',
      'recovery', 'mental-clarity', 'stress-mood', 'inflammation',
      'digestion', 'hormones', 'basic-info'
    ]

    return questionIds.map((qId, index) => {
      const answeredThis = sessions.filter(s => 
        s.quizAnswers && Object.keys(s.quizAnswers).includes(qId)
      ).length
      
      const answeredPrevious = index === 0 
        ? (metrics?.pageViews['/quiz'] || 0)
        : sessions.filter(s => 
            s.quizAnswers && Object.keys(s.quizAnswers).includes(questionIds[index - 1])
          ).length

      const dropOff = answeredPrevious > 0 
        ? (((answeredPrevious - answeredThis) / answeredPrevious) * 100)
        : 0

      return {
        questionId: qId,
        questionNumber: index + 1,
        answered: answeredThis,
        dropOff: dropOff,
        name: qId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      }
    })
  }

  const questionDropOffs = getQuestionDropOff()
  const topDropOffQuestions = questionDropOffs
    .filter(q => q.dropOff > 0)
    .sort((a, b) => b.dropOff - a.dropOff)
    .slice(0, 5)

  if (!metrics) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>

  return (
    <ProtectedRoute routeName="Analytics Dashboard">
      <DashboardContent 
        metrics={metrics}
        sessions={sessions}
        selectedSession={selectedSession}
        setSelectedSession={setSelectedSession}
        viewMode={viewMode}
        setViewMode={setViewMode}
        loadData={loadData}
        exportData={exportData}
        handleClearData={handleClearData}
        formatDuration={formatDuration}
        formatDate={formatDate}
        funnelSteps={funnelSteps}
        maxCount={maxCount}
        detailedSteps={detailedSteps}
        maxDetailedCount={maxDetailedCount}
        questionDropOffs={questionDropOffs}
        topDropOffQuestions={topDropOffQuestions}
      />
    </ProtectedRoute>
  )
}

function DashboardContent({
  metrics,
  sessions,
  selectedSession,
  setSelectedSession,
  viewMode,
  setViewMode,
  loadData,
  exportData,
  handleClearData,
  formatDuration,
  formatDate,
  funnelSteps,
  maxCount,
  detailedSteps,
  maxDetailedCount,
  questionDropOffs,
  topDropOffQuestions
}: {
  metrics: FunnelMetrics
  sessions: Session[]
  selectedSession: Session | null
  setSelectedSession: (session: Session | null) => void
  viewMode: 'simple' | 'detailed'
  setViewMode: (mode: 'simple' | 'detailed') => void
  loadData: () => void
  exportData: () => void
  handleClearData: () => void
  formatDuration: (ms: number) => string
  formatDate: (timestamp: number) => string
  funnelSteps: any[]
  maxCount: number
  detailedSteps: any[]
  maxDetailedCount: number
  questionDropOffs: any[]
  topDropOffQuestions: any[]
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                📊 Analytics Dashboard
              </h1>
              <p className="text-gray-600">
                Monitore o desempenho do seu funil de quiz em tempo real
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={loadData}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                Atualizar
              </button>
              <button
                onClick={exportData}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                <Download className="w-4 h-4" />
                Exportar JSON
              </button>
              <button
                onClick={handleClearData}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border-2 border-red-200 rounded-lg hover:bg-red-100 transition-all"
              >
                Limpar Dados
              </button>
            </div>
          </div>
          
          <Link href="/navigation">
            <button className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
              <ArrowRight className="w-4 h-4 rotate-180" />
              Voltar para Navegação
            </button>
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Total
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">
              {metrics.totalSessions}
            </p>
            <p className="text-sm text-gray-600">Sessões Totais</p>
          </motion.div>

          {/* Conversion Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                metrics.conversionRate >= 50 
                  ? 'text-green-600 bg-green-50'
                  : metrics.conversionRate >= 25
                  ? 'text-amber-600 bg-amber-50'
                  : 'text-red-600 bg-red-50'
              }`}>
                {metrics.conversionRate >= 50 ? '✓ Ótimo' : metrics.conversionRate >= 25 ? '⚡ Regular' : '⚠ Baixo'}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">
              {metrics.conversionRate.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-600">Taxa de Conclusão</p>
          </motion.div>

          {/* Average Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">
              {formatDuration(metrics.averageTime)}
            </p>
            <p className="text-sm text-gray-600">Tempo Médio</p>
          </motion.div>

          {/* Completions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">
              {metrics.totalCompletions}
            </p>
            <p className="text-sm text-gray-600">Quiz Completados</p>
          </motion.div>
        </div>

        {/* Funnel Visualization */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Funil de Conversão</h2>
            </div>
            
            {/* Toggle View Mode */}
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('simple')}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                  viewMode === 'simple'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Simplificado
              </button>
              <button
                onClick={() => setViewMode('detailed')}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                  viewMode === 'detailed'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Detalhado (Por Pergunta)
              </button>
            </div>
          </div>
          
          {/* Simple View */}
          {viewMode === 'simple' && (
            <div className="space-y-4">
              {funnelSteps.map((step, index) => {
              const percentage = metrics.totalSessions > 0 
                ? ((step.count / metrics.totalSessions) * 100).toFixed(1)
                : '0.0'
              const width = maxCount > 0 ? (step.count / maxCount) * 100 : 0
              
              const prevCount = index > 0 ? funnelSteps[index - 1].count : metrics.totalSessions
              const dropOff = prevCount > 0 
                ? (((prevCount - step.count) / prevCount) * 100).toFixed(1)
                : '0.0'
              
              return (
                <div key={step.page}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-300">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900">{step.name}</p>
                        <p className="text-xs text-gray-500">{step.page}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{step.count} visitantes</p>
                      <p className="text-xs text-gray-600">{percentage}% do total</p>
                      {index > 0 && (
                        <p className="text-xs text-red-600">-{dropOff}% drop-off</p>
                      )}
                    </div>
                  </div>
                  <div className="relative h-12 bg-gray-100 rounded-xl overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${width}%` }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`h-full rounded-xl ${
                        index === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                        index === 1 ? 'bg-gradient-to-r from-purple-500 to-purple-600' :
                        index === 2 ? 'bg-gradient-to-r from-pink-500 to-pink-600' :
                        index === 3 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                        'bg-gradient-to-r from-green-500 to-green-600'
                      }`}
                    />
                  </div>
                </div>
              )
            })}
            </div>
          )}

          {/* Detailed View - With Individual Questions */}
          {viewMode === 'detailed' && (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-4">
                📊 Visualização granular mostrando cada pergunta do quiz individualmente para identificar pontos exatos de abandono
              </p>
              
              <div className="max-h-[600px] overflow-y-auto pr-2 space-y-3">
                {detailedSteps.map((step, index) => {
                  const percentage = metrics.totalSessions > 0 
                    ? ((step.count / metrics.totalSessions) * 100).toFixed(1)
                    : '0.0'
                  const width = maxDetailedCount > 0 ? (step.count / maxDetailedCount) * 100 : 0
                  
                  const prevCount = index > 0 ? detailedSteps[index - 1].count : metrics.totalSessions
                  const dropOff = prevCount > 0 
                    ? (((prevCount - step.count) / prevCount) * 100).toFixed(1)
                    : '0.0'
                  
                  // Determine color based on step type
                  const getStepColor = () => {
                    if (step.type === 'page') {
                      if (step.page === '/welcome') return 'from-blue-500 to-blue-600'
                      if (step.page === '/processing') return 'from-pink-500 to-pink-600'
                      if (step.page === '/results-sales') return 'from-orange-500 to-orange-600'
                      if (step.page === '/results-protocol') return 'from-green-500 to-green-600'
                    }
                    return 'from-purple-500 to-purple-600' // Questions
                  }

                  const isQuestion = step.type === 'question'
                  const isHighDropOff = parseFloat(dropOff) > 15

                  return (
                    <div key={`${step.page}-${step.questionId || index}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className={`text-lg font-bold ${isQuestion ? 'text-purple-400' : 'text-gray-300'}`}>
                            {index + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className={`font-semibold ${isQuestion ? 'text-sm' : 'text-base'} text-gray-900`}>
                                {step.name}
                              </p>
                              {isQuestion && (
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">
                                  Pergunta
                                </span>
                              )}
                            </div>
                            {!isQuestion && (
                              <p className="text-xs text-gray-500">{step.page}</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold text-gray-900 ${isQuestion ? 'text-sm' : 'text-base'}`}>
                            {step.count} {isQuestion ? 'respostas' : 'visitantes'}
                          </p>
                          <p className="text-xs text-gray-600">{percentage}% do total</p>
                          {index > 0 && (
                            <p className={`text-xs font-semibold ${isHighDropOff ? 'text-red-600' : 'text-orange-600'}`}>
                              {isHighDropOff && '⚠️ '}-{dropOff}% drop-off
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={`relative ${isQuestion ? 'h-8' : 'h-12'} bg-gray-100 rounded-xl overflow-hidden`}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${width}%` }}
                          transition={{ duration: 0.5, delay: index * 0.02 }}
                          className={`h-full rounded-xl bg-gradient-to-r ${getStepColor()}`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Top Drop-off Questions Alert */}
        {topDropOffQuestions.length > 0 && (
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  ⚠️ Perguntas com Maior Abandono
                </h2>
                <p className="text-gray-700">
                  Estas perguntas têm as maiores taxas de drop-off. Considere simplificar ou reposicionar no quiz.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topDropOffQuestions.map((q, index) => (
                <motion.div
                  key={q.questionId}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-5 rounded-xl border-2 border-red-200"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl font-bold text-red-600">#{index + 1}</span>
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-semibold">
                      Q{q.questionNumber}
                    </span>
                  </div>
                  <p className="font-semibold text-gray-900 mb-2">{q.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{q.answered} respostas</span>
                    <span className="text-lg font-bold text-red-600">
                      -{q.dropOff.toFixed(1)}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Question-Level Insights */}
        {viewMode === 'detailed' && Object.keys(metrics.questionAnswers).length > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-900">Análise Detalhada por Pergunta</h2>
            </div>
            
            <div className="space-y-6">
              {Object.entries(metrics.questionAnswers).slice(0, 11).map(([questionId, answers]) => {
                const totalAnswers = Object.values(answers).reduce((sum: number, count) => sum + (count as number), 0)
                const sortedAnswers = Object.entries(answers).sort(([, a], [, b]) => (b as number) - (a as number))
                
                return (
                  <div key={questionId} className="p-5 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900">
                        {questionId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </h3>
                      <span className="text-sm font-semibold text-purple-600 bg-white px-3 py-1 rounded-full">
                        {totalAnswers} respostas
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      {sortedAnswers.map(([answer, count]) => {
                        const percentage = ((count as number / totalAnswers) * 100).toFixed(1)
                        return (
                          <div key={answer} className="flex items-center gap-3">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium text-gray-700">{answer}</span>
                                <span className="text-sm font-bold text-gray-900">{count} ({percentage}%)</span>
                              </div>
                              <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{ duration: 0.5 }}
                                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Drop-off Analysis */}
        {Object.keys(metrics.dropOffByPage).length > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-900">Análise de Drop-off por Página</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(metrics.dropOffByPage)
                .sort(([, a], [, b]) => b - a)
                .map(([page, count]) => (
                  <div key={page} className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
                    <p className="text-2xl font-bold text-amber-900 mb-1">{count}</p>
                    <p className="text-sm text-amber-700 font-medium">{page}</p>
                    <p className="text-xs text-amber-600 mt-1">
                      {((count / metrics.totalSessions) * 100).toFixed(1)}% saíram aqui
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Recent Sessions */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Sessões Recentes</h2>
            <span className="text-sm text-gray-500">({sessions.length} no total)</span>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {sessions.slice(0, 20).map((session) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setSelectedSession(session)}
                className="p-4 border-2 border-gray-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {session.id.substring(0, 20)}...
                      </span>
                      {session.completed && (
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                          ✓ Completo
                        </span>
                      )}
                      {session.convertedToSales && (
                        <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                          💰 Converteu
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatDate(session.startTime)}
                      </span>
                      {session.endTime && (
                        <span className="flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          {formatDuration(session.endTime - session.startTime)}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {session.events.filter(e => e.eventType === 'page_view').length} páginas
                      </span>
                      {session.segment && (
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          session.segment === 'optimal' ? 'text-green-600 bg-green-50' :
                          session.segment === 'moderate' ? 'text-amber-600 bg-amber-50' :
                          session.segment === 'high' ? 'text-orange-600 bg-orange-50' :
                          'text-red-600 bg-red-50'
                        }`}>
                          {session.segment.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  <MousePointerClick className="w-5 h-5 text-gray-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Session Detail Modal */}
        {selectedSession && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50"
            onClick={() => setSelectedSession(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Detalhes da Sessão</h3>
                <button
                  onClick={() => setSelectedSession(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">ID da Sessão</p>
                  <p className="font-mono text-sm bg-gray-100 p-2 rounded">{selectedSession.id}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Início</p>
                    <p className="font-semibold">{formatDate(selectedSession.startTime)}</p>
                  </div>
                  {selectedSession.endTime && (
                    <div>
                      <p className="text-sm text-gray-600">Duração</p>
                      <p className="font-semibold">
                        {formatDuration(selectedSession.endTime - selectedSession.startTime)}
                      </p>
                    </div>
                  )}
                </div>
                {selectedSession.cellularAge && (
                  <div>
                    <p className="text-sm text-gray-600">Idade Celular</p>
                    <p className="text-2xl font-bold text-blue-600">{selectedSession.cellularAge} anos</p>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3">Eventos ({selectedSession.events.length})</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedSession.events.map((event, index) => (
                    <div key={event.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <span className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            event.eventType === 'page_view' ? 'text-blue-600 bg-blue-50' :
                            event.eventType === 'quiz_start' ? 'text-green-600 bg-green-50' :
                            event.eventType === 'question_answered' ? 'text-purple-600 bg-purple-50' :
                            event.eventType === 'quiz_complete' ? 'text-emerald-600 bg-emerald-50' :
                            event.eventType === 'cta_click' ? 'text-orange-600 bg-orange-50' :
                            'text-gray-600 bg-gray-100'
                          }`}>
                            {event.eventType}
                          </span>
                          <span className="text-sm font-medium text-gray-700">{event.page}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(event.timestamp).toLocaleTimeString('pt-BR')}
                        </p>
                        {event.metadata && (
                          <pre className="text-xs text-gray-600 mt-1 overflow-x-auto">
                            {JSON.stringify(event.metadata, null, 2)}
                          </pre>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

