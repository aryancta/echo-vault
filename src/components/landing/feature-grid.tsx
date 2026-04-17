"use client"

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Plus, Eye, Sparkles } from 'lucide-react'
import { LANDING_COPY } from '@/lib/constants'

const iconMap = {
  Plus,
  Eye,
  Sparkles,
}

export function FeatureGrid() {
  return (
    <section className="px-6 lg:px-8 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            How <span className="text-cosmic-gradient">EchoVault</span> Works
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Three simple steps to transform your digital fragments into a living constellation of knowledge
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {LANDING_COPY.features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap]
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-8 h-full hover:bg-white/10 transition-colors group">
                  <div className="space-y-6">
                    {/* Icon */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-400/20 border border-purple-500/30">
                      <Icon className="h-6 w-6 text-purple-400 group-hover:text-cyan-400 transition-colors" />
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Visual indicator */}
                    <div className="flex items-center space-x-2 pt-4">
                      <div className="h-2 w-2 rounded-full bg-purple-400 animate-pulse-glow" />
                      <div className="h-1 flex-1 bg-gradient-to-r from-purple-400/50 to-transparent rounded" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Connection visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="relative mt-16"
        >
          <div className="flex justify-center">
            <svg width="400" height="100" className="text-purple-400/30">
              <defs>
                <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              
              {/* Flow arrow */}
              <path
                d="M50 50 L150 50 L250 50 L350 50"
                stroke="url(#flow-gradient)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
              
              {/* Arrow heads */}
              <polygon points="140,45 150,50 140,55" fill="currentColor" opacity="0.6" />
              <polygon points="240,45 250,50 240,55" fill="currentColor" opacity="0.6" />
              <polygon points="340,45 350,50 340,55" fill="currentColor" opacity="0.6" />
            </svg>
          </div>
          
          <p className="text-center text-white/50 text-sm mt-4">
            Your journey from scattered saves to meaningful rediscovery
          </p>
        </motion.div>
      </div>
    </section>
  )
}