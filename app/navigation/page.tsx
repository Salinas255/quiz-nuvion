'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { 
  Home, 
  ClipboardList, 
  FileText, 
  Activity,
  ShoppingCart,
  CheckCircle,
  ArrowRight,
  Search,
  Filter,
  ExternalLink,
  RefreshCw
} from 'lucide-react'

interface Page {
  id: string
  title: string
  path: string
  description: string
  status: 'live' | 'testing' | 'draft'
  category: 'funnel' | 'results' | 'checkout'
  icon: any
}

const pages: Page[] = [
  {
    id: 'analytics',
    title: '📊 Analytics Dashboard',
    path: '/dev-dashboard',
    description: 'Real-time funnel metrics, conversion tracking, and session analysis',
    status: 'live',
    category: 'funnel',
    icon: Activity
  },
  {
    id: '1',
    title: 'Welcome Page',
    path: '/welcome',
    description: 'Landing page with quiz introduction and value proposition',
    status: 'live',
    category: 'funnel',
    icon: Home
  },
  {
    id: '2',
    title: 'Quiz Questions',
    path: '/quiz',
    description: 'Interactive quiz with 11 questions, feedback, and testimonials',
    status: 'live',
    category: 'funnel',
    icon: ClipboardList
  },
  {
    id: '3',
    title: 'Processing Screen',
    path: '/processing',
    description: 'Animated loading screen while calculating results',
    status: 'live',
    category: 'funnel',
    icon: Activity
  },
  {
    id: '5',
    title: 'Results - Diagnosis',
    path: '/results-sales',
    description: 'Diagnosis page with risk level, profile type, and key findings',
    status: 'live',
    category: 'results',
    icon: FileText
  },
  {
    id: '6',
    title: 'Results - Protocol',
    path: '/results-protocol',
    description: 'VSL + Sales page with pricing, bonuses, and guarantee',
    status: 'live',
    category: 'results',
    icon: ShoppingCart
  },
  {
    id: '7',
    title: 'Reversal Protocol VSL',
    path: '/reversal-protocol',
    description: 'VSL page for Moderate Risk segment (Reversal Protocol)',
    status: 'live',
    category: 'results',
    icon: ShoppingCart
  },
  {
    id: '8',
    title: 'Recovery Protocol VSL',
    path: '/recovery-protocol',
    description: 'VSL page for High Risk segment (Recovery Protocol)',
    status: 'live',
    category: 'results',
    icon: ShoppingCart
  },
  {
    id: '9',
    title: 'Intensive Rescue Protocol VSL',
    path: '/intensive-rescue-protocol',
    description: 'VSL page for Critical Risk segment (Intensive Rescue Protocol)',
    status: 'live',
    category: 'results',
    icon: ShoppingCart
  },
  {
    id: '10',
    title: 'Optimal Range VSL',
    path: '/optimal-range',
    description: 'VSL page for Optimal Health segment (Optimal Range)',
    status: 'live',
    category: 'results',
    icon: ShoppingCart
  }
]

// Segment test pages
const segmentPages = [
  { segment: 'optimal', label: 'Optimal Profile', color: 'emerald', description: 'Gap: -2 to +3 years' },
  { segment: 'moderate', label: 'Moderate Profile', color: 'amber', description: 'Gap: +4 to +8 years' },
  { segment: 'high', label: 'High Profile', color: 'orange', description: 'Gap: +9 to +15 years' },
  { segment: 'veryHigh', label: 'Very High Profile', color: 'rose', description: 'Gap: +16+ years' }
]

export default function NavigationPage() {
  return (
    <ProtectedRoute routeName="Navigation Center">
      <NavigationContent />
    </ProtectedRoute>
  )
}

function NavigationContent() {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'funnel' | 'results' | 'checkout'>('all')
  const [search, setSearch] = useState('')

  const filteredPages = pages.filter(page => {
    const matchesFilter = filter === 'all' || page.category === filter
    const matchesSearch = page.title.toLowerCase().includes(search.toLowerCase()) || 
                         page.description.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'testing': return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'draft': return 'bg-gray-100 text-gray-700 border-gray-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h1 className="text-4xl wellness-heading mb-2">
                🎯 Funnel Navigation Center
              </h1>
              <p className="text-[#6B636D]">
                Quick access to all pages in your wellness quiz funnel
              </p>
            </div>
            <Link href="/welcome">
              <button className="wellness-button inline-flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span>Go to Welcome</span>
              </button>
            </Link>
          </motion.div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9B8FA3]" />
              <input
                type="text"
                placeholder="Search pages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#D75679] focus:outline-none focus:ring-2 focus:ring-[#D75679]/20 transition-all"
              />
            </div>
            
            <div className="flex gap-2">
              {['all', 'funnel', 'results', 'checkout'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === f
                      ? 'bg-[#D75679] text-white'
                      : 'bg-white border border-gray-200 text-[#6B636D] hover:border-[#D75679]'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Page Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredPages.map((page, index) => {
            const Icon = page.icon
            return (
              <motion.div
                key={page.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="wellness-card p-6 group hover:shadow-2xl transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#D75679] to-[#9B89C7]">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getStatusColor(page.status)}`}>
                    {page.status}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl wellness-heading mb-2">
                  {page.title}
                </h3>
                <p className="text-sm text-[#6B636D] mb-4 leading-relaxed">
                  {page.description}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link
                    href={page.path}
                    className="flex-1 w-full py-2 px-4 rounded-lg bg-gradient-to-r from-[#D75679] to-[#9B89C7] text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 no-underline"
                  >
                    <span>View</span>
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>

                {/* Path */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-[#9B8FA3] font-mono">
                    {page.path}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Segment Testing Section */}
        <div className="mb-12">
          <h2 className="text-2xl wellness-heading mb-6 flex items-center gap-2">
            <Filter className="w-6 h-6 text-[#D75679]" />
            Preview All 4 Segment Variants
          </h2>
          <p className="text-[#6B636D] mb-6">
            Acesse diretamente cada uma das 4 versões das páginas de resultado para analisar o copy personalizado de cada segmento
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {segmentPages.map((seg, index) => (
              <motion.div
                key={seg.segment}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`wellness-card p-5 border-2 border-${seg.color}-200 hover:border-${seg.color}-400 transition-all`}
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-${seg.color}-400 to-${seg.color}-600 flex items-center justify-center mb-3`}>
                  <span className="text-2xl">
                    {seg.segment === 'optimal' && '✅'}
                    {seg.segment === 'moderate' && '⚡'}
                    {seg.segment === 'high' && '⚠️'}
                    {seg.segment === 'veryHigh' && '🚨'}
                  </span>
                </div>
                <h3 className="font-bold text-[#2A2328] mb-2">{seg.label}</h3>
                <p className="text-xs text-[#6B636D] mb-4">{seg.description}</p>
                
                <div className="space-y-2">
                  <Link 
                    href={`/results-sales?segment=${seg.segment}`}
                    className={`block w-full py-2 px-4 rounded-lg bg-${seg.color}-100 text-${seg.color}-700 font-semibold hover:bg-${seg.color}-200 transition-all text-sm text-center no-underline`}
                  >
                    📋 Diagnosis Page
                  </Link>
                  <Link 
                    href={`/results-protocol?segment=${seg.segment}`}
                    className={`block w-full py-2 px-4 rounded-lg bg-${seg.color}-50 border border-${seg.color}-200 text-${seg.color}-700 font-semibold hover:bg-${seg.color}-100 transition-all text-sm text-center no-underline mb-2`}
                  >
                    💰 Protocol/Sales Page (Old)
                  </Link>
                  <Link 
                    href={
                      seg.segment === 'moderate' ? '/reversal-protocol' :
                      seg.segment === 'high' ? '/recovery-protocol' :
                      seg.segment === 'veryHigh' ? '/intensive-rescue-protocol' :
                      '/optimal-range'
                    }
                    className={`block w-full py-2 px-4 rounded-lg bg-${seg.color}-100 text-${seg.color}-700 font-semibold hover:bg-${seg.color}-200 transition-all text-sm text-center no-underline`}
                  >
                    🎬 VSL Page (New)
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="wellness-card p-8">
          <h2 className="text-2xl wellness-heading mb-6">
            Quick Actions
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.clear()
                  window.location.href = '/welcome'
                }
              }}
              className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-[#D75679] hover:bg-pink-50 transition-all group"
            >
              <RefreshCw className="w-5 h-5 text-[#D75679]" />
              <div className="text-left">
                <p className="font-semibold text-[#2A2328]">Reset Quiz</p>
                <p className="text-xs text-[#6B636D]">Clear all data and start fresh</p>
              </div>
            </button>

            <Link href="/funnel-overview">
              <button className="w-full flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-[#9B89C7] hover:bg-purple-50 transition-all group">
                <ExternalLink className="w-5 h-5 text-[#9B89C7]" />
                <div className="text-left">
                  <p className="font-semibold text-[#2A2328]">Old Overview</p>
                  <p className="text-xs text-[#6B636D]">Legacy funnel overview page</p>
                </div>
              </button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-[#D75679] mb-2">{pages.length}</p>
            <p className="text-sm text-[#6B636D]">Total Pages</p>
          </div>
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-emerald-600 mb-2">
              {pages.filter(p => p.status === 'live').length}
            </p>
            <p className="text-sm text-[#6B636D]">Live</p>
          </div>
          <div className="wellness-card p-6 text-center">
            <p className="text-3xl font-bold text-amber-600 mb-2">
              {pages.filter(p => p.status === 'testing').length}
            </p>
            <p className="text-sm text-[#6B636D]">Testing</p>
          </div>
        </div>
      </div>
    </div>
  )
}


