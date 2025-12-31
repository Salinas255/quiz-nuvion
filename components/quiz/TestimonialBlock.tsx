// ============================================
// TESTIMONIAL BLOCK - PREMIUM WELLNESS DESIGN (REWRITTEN)
// ============================================
'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import Image from 'next/image'

export interface Testimonial {
  name: string
  age: number
  location: string
  headline: string
  before: string
  after: string
  quote: string
  image?: string
}

interface TestimonialBlockProps {
  testimonial: Testimonial
  onContinue: () => void
}

export function TestimonialBlock({ testimonial, onContinue }: TestimonialBlockProps) {
  const { name, age, location, headline, before, after, quote, image } = testimonial
  
  // Generate initials from name
  const initials = name.split(' ').map(n => n[0]).join('')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50/30 via-white to-purple-50/30 px-4 py-8 md:py-12">
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-pink-100 shadow-xl px-6 md:px-10 py-8 md:py-12 text-center space-y-6">
          
          {/* Stars */}
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-pink-500 text-pink-500" />
            ))}
          </div>

          {/* Headline */}
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight px-4">
            {headline}
          </h3>

          {/* Profile Image - RECTANGULAR */}
          <div className="flex flex-col items-center gap-4 py-4">
            {image ? (
              <div className="w-48 h-60 md:w-64 md:h-80 rounded-2xl overflow-hidden border-2 border-pink-200 shadow-xl bg-white relative">
                <Image 
                  src={image} 
                  alt={name} 
                  width={256}
                  height={320}
                  className="w-full h-full object-cover object-center"
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                  onError={(e) => {
                    // Fallback to initials if image fails
                    const target = e.currentTarget
                    target.style.display = 'none'
                  }}
                />
              </div>
            ) : (
              <div className="w-48 h-60 md:w-64 md:h-80 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center border-2 border-pink-200 shadow-xl">
                <span className="text-5xl md:text-7xl font-bold text-white">{initials}</span>
              </div>
            )}
            
            <div>
              <p className="text-base font-bold text-gray-900">{name}, {age}</p>
              <p className="text-sm text-gray-600">{location}</p>
            </div>
          </div>

          {/* Quote */}
          <p className="text-base md:text-lg text-gray-700 leading-relaxed italic max-w-xl mx-auto px-4">
            "{quote}"
          </p>

          {/* Before/After Cards */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-md mx-auto pt-4">
            {/* Before */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-4 md:p-5 rounded-xl border-2 border-pink-200 shadow-sm">
              <p className="text-xs md:text-sm font-bold text-pink-700 mb-2 uppercase">Before</p>
              <p className="text-xs md:text-sm text-gray-700 leading-tight">{before}</p>
            </div>

            {/* After */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 md:p-5 rounded-xl border-2 border-emerald-200 shadow-sm">
              <p className="text-xs md:text-sm font-bold text-emerald-700 mb-2 uppercase flex items-center justify-center gap-1">
                After <span>✓</span>
              </p>
              <p className="text-xs md:text-sm text-gray-700 leading-tight">{after}</p>
            </div>
          </div>

          {/* Timeline */}
          <p className="text-xs text-gray-500 pt-2">
            ⏱️ Results in 45-90 days
          </p>

          {/* Continue Button */}
          <div className="pt-4">
            <button
              onClick={onContinue}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <span>Continue Assessment</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed pt-4">
            Individual results may vary. This testimonial represents one person's experience.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
