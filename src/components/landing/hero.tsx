"use client"

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Sparkles, ArrowRight, Eye } from 'lucide-react'
import Link from 'next/link'
import { LANDING_COPY } from '@/lib/constants'

export function Hero() {
  return (
    <section className="relative px-6 lg:px-8 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        {/* Animated background constellation */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse-glow" />
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse-glow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M25% 25% L75% 33%"
              stroke="url(#connection-gradient)"
              strokeWidth="0.5"
              fill="none"
              className="animate-pulse"
            />
            <path
              d="M75% 33% L50% 66%"
              stroke="url(#connection-gradient)"
              strokeWidth="0.5"
              fill="none"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Logo and brand */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 glow">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">EchoVault</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
            <span className="text-cosmic-gradient">
              {LANDING_COPY.hero.headline}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            {LANDING_COPY.hero.subheadline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500 glow text-lg px-8 py-6">
              <Link href="/onboarding" className="flex items-center gap-2">
                {LANDING_COPY.hero.cta}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6">
              <Link href="/research" className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                {LANDING_COPY.hero.secondaryCta}
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute -top-10 -right-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-float"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-xl animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>
    </section>
  )
}