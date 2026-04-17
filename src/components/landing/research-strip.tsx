"use client"

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { TrendingUp } from 'lucide-react'
import { LANDING_COPY } from '@/lib/constants'

export function ResearchStrip() {
  return (
    <section className="px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-4xl"
      >
        <Card className="glass p-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-400/20">
              <TrendingUp className="h-6 w-6 text-yellow-400" />
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-cosmic-gradient">
                {LANDING_COPY.social_proof.stat}
              </div>
              <div className="text-sm text-white/60">
                Research finding
              </div>
            </div>
          </div>
          
          <p className="text-xl text-white/80 leading-relaxed">
            {LANDING_COPY.social_proof.description}
          </p>
          
          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-purple-400 animate-pulse-glow" />
              <span>User interviews</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse-glow" />
              <span>Behavioral analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse-glow" />
              <span>Digital habits study</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  )
}