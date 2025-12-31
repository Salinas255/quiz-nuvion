'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Home, 
  FileQuestion, 
  BarChart3, 
  ShoppingCart,
  Eye,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Award,
  AlertTriangle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react'

interface PageCard {
  title: string
  path: string
  description: string
  icon: any
  color: string
  bgGradient: string
  status: 'live' | 'wip' | 'planned'
}

export default function FunnelOverviewPage() {
  const [filter, setFilter] = useState<'all' | 'live' | 'wip'>('all')

  const pages: PageCard[] = [
    {
      title: 'Welcome Page',
      path: '/welcome',
      description: 'Landing page with value proposition and quiz intro',
      icon: Home,
      color: 'text-purple-600',
      bgGradient: 'from-purple-50 to-pink-50',
      status: 'live'
    },
    {
      title: 'Quiz',
      path: '/quiz',
      description: 'Interactive assessment with 11 questions, testimonials, and feedback',
      icon: FileQuestion,
      color: 'text-pink-600',
      bgGradient: 'from-pink-50 to-rose-50',
      status: 'live'
    },
    {
      title: 'Processing',
      path: '/processing',
      description: 'Loading animation while calculating results',
      icon: RefreshCw,
      color: 'text-blue-600',
      bgGradient: 'from-blue-50 to-indigo-50',
      status: 'live'
    },
    {
      title: 'Results Sales (Page 1)',
      path: '/results-sales',
      description: 'NEW: Diagnosis page with profile type, risk level, and key findings',
      icon: Award,
      color: 'text-orange-600',
      bgGradient: 'from-orange-50 to-amber-50',
      status: 'live'
    },
    {
      title: 'Results Protocol (Page 2)',
      path: '/results-protocol',
      description: 'NEW: VSL + pricing + bonuses + guarantee + FAQ',
      icon: ShoppingCart,
      color: 'text-rose-600',
      bgGradient: 'from-rose-50 to-pink-50',
      status: 'live'
    }
  ]

  const filteredPages = pages.filter(page => 
    filter === 'all' ? true : page.status === filter
  )

  const handleResetQuiz = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear()
      window.location.href = '/welcome'
    }
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-[#D75679] mb-4">
            <Eye className="w-4 h-4" />
            <span>Funnel Overview & Navigation</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl wellness-heading mb-4">
            Wellness Quiz Funnel
          </h1>
          <p className="text-lg text-[#6B636D] max-w-2xl mx-auto">
            Navigate through all pages, test the flow, and optimize the funnel
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <button
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#D75679] text-[#D75679] rounded-xl font-semibold hover:bg-pink-50 transition-all"
          >
            <RefreshCw className="w-5 h-5" />
            Reset Quiz Data
          </button>
          
          <Link href="/welcome">
            <button className="wellness-button inline-flex items-center gap-2 px-6 py-3">
              <Home className="w-5 h-5" />
              Start From Beginning
            </button>
          </Link>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'all'
                ? 'bg-[#D75679] text-white'
                : 'bg-white text-[#6B636D] border border-gray-200 hover:border-[#D75679]'
            }`}
          >
            All Pages ({pages.length})
          </button>
          <button
            onClick={() => setFilter('live')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === 'live'
                ? 'bg-[#D75679] text-white'
                : 'bg-white text-[#6B636D] border border-gray-200 hover:border-[#D75679]'
            }`}
          >
            Live ({pages.filter(p => p.status === 'live').length})
          </button>
        </div>

        {/* Pages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPages.map((page, index) => {
            const Icon = page.icon
            return (
              <motion.div
                key={page.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={page.path}>
                  <div className={`wellness-card p-6 h-full hover:shadow-xl transition-all cursor-pointer group bg-gradient-to-br ${page.bgGradient}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-white shadow-md ${page.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                        page.status === 'live' 
                          ? 'bg-emerald-100 text-emerald-700'
                          : page.status === 'wip'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {page.status === 'live' ? '✓ Live' : page.status === 'wip' ? 'WIP' : 'Planned'}
                      </div>
                    </div>
                    
                    <h3 className="text-xl wellness-heading mb-2 group-hover:text-[#D75679] transition-colors">
                      {page.title}
                    </h3>
                    
                    <p className="text-sm text-[#6B636D] leading-relaxed mb-4">
                      {page.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-sm text-[#D75679] font-semibold">
                      <span>View Page</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Results Variants Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl wellness-heading mb-6 text-center">
            🎯 Test Different Result Segments
          </h2>
          <p className="text-center text-[#6B636D] mb-8">
            Both results pages dynamically change based on the segment. Change the <code className="bg-gray-100 px-2 py-1 rounded text-sm">segment</code> variable to test each variant.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="wellness-card p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-emerald-800">OPTIMAL</h3>
              </div>
              <p className="text-xs text-emerald-700 mb-2">Gap: -2 to +3 Years</p>
              <p className="text-xs text-[#6B636D]">Maintenance Protocol</p>
            </div>

            <div className="wellness-card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-amber-800">MODERATE</h3>
              </div>
              <p className="text-xs text-amber-700 mb-2">Gap: +4 to +8 Years</p>
              <p className="text-xs text-[#6B636D]">Reversal Protocol</p>
            </div>

            <div className="wellness-card p-5 bg-gradient-to-br from-orange-50 to-rose-50 border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h3 className="font-bold text-orange-800">HIGH</h3>
              </div>
              <p className="text-xs text-orange-700 mb-2">Gap: +9 to +15 Years</p>
              <p className="text-xs text-[#6B636D]">Recovery Protocol</p>
            </div>

            <div className="wellness-card p-5 bg-gradient-to-br from-rose-50 to-pink-50 border-2 border-rose-200">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-5 h-5 text-rose-600" />
                <h3 className="font-bold text-rose-800">VERY HIGH</h3>
              </div>
              <p className="text-xs text-rose-700 mb-2">Gap: +16+ Years</p>
              <p className="text-xs text-[#6B636D]">Intensive Rescue Protocol</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-sm text-amber-800 text-center">
              <span className="font-bold">To test segments:</span> Edit the <code className="bg-amber-100 px-2 py-1 rounded mx-1">segment</code> variable in <code className="bg-amber-100 px-2 py-1 rounded">results-sales/page.tsx</code> and <code className="bg-amber-100 px-2 py-1 rounded">results-protocol/page.tsx</code>
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-4 gap-6"
        >
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-[#D75679] mb-2">7</p>
            <p className="text-sm text-[#6B636D]">Total Pages</p>
          </div>
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-emerald-600 mb-2">11</p>
            <p className="text-sm text-[#6B636D]">Quiz Questions</p>
          </div>
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-purple-600 mb-2">14</p>
            <p className="text-sm text-[#6B636D]">Testimonials</p>
          </div>
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-amber-600 mb-2">4</p>
            <p className="text-sm text-[#6B636D]">Result Segments</p>
          </div>
        </motion.div>

        {/* Funnel Flow Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 wellness-card p-8"
        >
          <h2 className="text-2xl wellness-heading mb-8 text-center">
            Funnel Flow
          </h2>
          
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              { label: '1. Welcome', path: '/welcome', color: 'purple' },
              { label: '2. Quiz (11 Questions)', path: '/quiz', color: 'pink' },
              { label: '3. Processing', path: '/processing', color: 'blue' },
              { label: '4. Results/Diagnosis', path: '/results-sales', color: 'orange' },
              { label: '5. Protocol/VSL', path: '/results-protocol', color: 'rose' },
            ].map((step, index) => (
              <div key={index}>
                <Link href={step.path}>
                  <div className={`flex items-center gap-4 p-4 bg-gradient-to-r from-${step.color}-50 to-${step.color}-100/50 rounded-xl border border-${step.color}-200 hover:shadow-lg transition-all cursor-pointer group`}>
                    <div className={`w-10 h-10 rounded-full bg-${step.color}-500 text-white flex items-center justify-center font-bold`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#2A2328] group-hover:text-[#D75679] transition-colors">
                        {step.label}
                      </p>
                      <p className="text-xs text-[#9B8FA3]">{step.path}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-[#9B8FA3] group-hover:text-[#D75679] group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
                
                {index < 5 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#D75679] to-[#9B89C7]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="wellness-card p-6">
            <h3 className="text-lg wellness-heading mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              What's Working
            </h3>
            <ul className="space-y-2 text-sm text-[#58505A]">
              <li>✅ Premium design with feminine wellness aesthetic</li>
              <li>✅ 11 questions with inline feedback</li>
              <li>✅ 14 personalized testimonials</li>
              <li>✅ Loading states and transitions</li>
              <li>✅ 4 dynamic result segments</li>
              <li>✅ Mobile-responsive throughout</li>
            </ul>
          </div>

          <div className="wellness-card p-6">
            <h3 className="text-lg wellness-heading mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              To Be Completed
            </h3>
            <ul className="space-y-2 text-sm text-[#58505A]">
              <li>⏳ VSL video integration</li>
              <li>⏳ Checkout page connection</li>
              <li>⏳ Analytics tracking</li>
              <li>⏳ Email capture</li>
              <li>⏳ A/B testing setup</li>
              <li>⏳ Real testimonial images (14 needed)</li>
            </ul>
          </div>
        </motion.div>

        {/* Dev Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            📝 Developer Notes
          </h3>
          <div className="text-sm text-blue-800 space-y-2">
            <p>
              <span className="font-bold">To test segment variants:</span> Change <code className="bg-blue-100 px-2 py-1 rounded">const segment = 'high'</code> to 'optimal', 'moderate', 'high', or 'veryHigh'
            </p>
            <p>
              <span className="font-bold">File locations:</span>
            </p>
            <ul className="ml-4 space-y-1">
              <li>• Quiz config: <code className="bg-blue-100 px-2 py-1 rounded">config/quizConfig.ts</code></li>
              <li>• State management: <code className="bg-blue-100 px-2 py-1 rounded">store/quizStore.ts</code></li>
              <li>• Results pages: <code className="bg-blue-100 px-2 py-1 rounded">app/results-sales/</code> & <code className="bg-blue-100 px-2 py-1 rounded">app/results-protocol/</code></li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


