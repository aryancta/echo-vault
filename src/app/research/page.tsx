"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  ArrowLeft,
  Users,
  BarChart3,
  Eye,
  Lightbulb,
  MessageSquare,
  TrendingUp,
  Target,
  Zap
} from 'lucide-react'
import Link from 'next/link'

interface ResearchData {
  insights: Array<{
    id: string
    title: string
    detail: string
    source: string
    priority: string
  }>
  quotes: Array<{
    id: string
    text: string
    source: string
    context: string
  }>
  iterations: Array<{
    id: string
    title: string
    before: string
    after: string
    reason: string
  }>
}

const priorityColors = {
  high: 'bg-red-500/20 text-red-300',
  medium: 'bg-yellow-500/20 text-yellow-300',
  low: 'bg-green-500/20 text-green-300',
}

const sourceIcons = {
  survey: BarChart3,
  interview: Users,
  observation: Eye,
}

export default function ResearchPage() {
  const [data, setData] = useState<ResearchData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/research')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading research data...</div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Failed to load research data</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10 mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Landing
            </Button>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl font-bold text-white">
              Design Process & Research
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Understanding user needs, iterating on solutions, and validating design decisions through research and testing.
            </p>
          </motion.div>
        </div>

        {/* Research Insights */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-semibold text-white mb-2">
              Research Insights
            </h2>
            <p className="text-white/60">
              Key findings from user interviews, surveys, and behavioral observations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.insights.map((insight, index) => {
              const Icon = sourceIcons[insight.source as keyof typeof sourceIcons] || Lightbulb
              
              return (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass p-6 h-full">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center">
                            <Icon className="h-5 w-5 text-purple-400" />
                          </div>
                          <div>
                            <Badge 
                              variant="outline" 
                              className={`text-xs border-0 ${priorityColors[insight.priority as keyof typeof priorityColors]}`}
                            >
                              {insight.priority} priority
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-white mb-2">
                          {insight.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed">
                          {insight.detail}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-white/50">
                        <Icon className="h-4 w-4" />
                        <span className="capitalize">{insight.source}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* User Quotes */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-semibold text-white mb-2">
              User Voices
            </h2>
            <p className="text-white/60">
              Direct quotes from user interviews and testing sessions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.quotes.map((quote, index) => (
              <motion.div
                key={quote.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-6 h-full">
                  <div className="space-y-4">
                    <MessageSquare className="h-8 w-8 text-cyan-400" />
                    
                    <blockquote className="text-white/80 italic leading-relaxed">
                      "{quote.text}"
                    </blockquote>
                    
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <div className="text-sm font-medium text-white">
                        {quote.source}
                      </div>
                      <div className="text-xs text-white/50">
                        {quote.context}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Design Iterations */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-semibold text-white mb-2">
              Design Iterations
            </h2>
            <p className="text-white/60">
              How user feedback shaped the evolution of EchoVault
            </p>
          </motion.div>

          <div className="space-y-8">
            {data.iterations.map((iteration, index) => (
              <motion.div
                key={iteration.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-400/20 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-yellow-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">
                        {iteration.title}
                      </h3>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-red-400" />
                          <span className="text-sm font-medium text-white">Before</span>
                        </div>
                        <p className="text-white/70 leading-relaxed pl-5">
                          {iteration.before}
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-green-400" />
                          <span className="text-sm font-medium text-white">After</span>
                        </div>
                        <p className="text-white/70 leading-relaxed pl-5">
                          {iteration.after}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-white/10">
                      <div className="flex items-start gap-3">
                        <Target className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-sm font-medium text-white block mb-1">
                            Why this change?
                          </span>
                          <p className="text-white/70 text-sm leading-relaxed">
                            {iteration.reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Design Principles */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-semibold text-white mb-2">
              Core Design Principles
            </h2>
            <p className="text-white/60">
              The foundational principles that guided every design decision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Calm Discovery',
                description: 'Rediscovery should feel serendipitous and gentle, not forced or overwhelming.',
                icon: Eye,
              },
              {
                title: 'Emotional Connection',
                description: 'The interface should evoke wonder and create meaningful connections with content.',
                icon: MessageSquare,
              },
              {
                title: 'Contextual Intelligence',
                description: 'Show the right content at the right time based on user context and behavior.',
                icon: TrendingUp,
              },
            ].map((principle, index) => {
              const Icon = principle.icon
              
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass p-6 text-center">
                    <div className="space-y-4">
                      <div className="h-16 w-16 mx-auto bg-gradient-to-br from-purple-500/20 to-cyan-400/20 rounded-2xl flex items-center justify-center">
                        <Icon className="h-8 w-8 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {principle.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="glass p-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-white">
                Experience the Result
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto">
                All of this research and iteration led to EchoVault. 
                Try it yourself and see how contextual rediscovery can transform your relationship with saved content.
              </p>
              <Link href="/onboarding">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500">
                  Try EchoVault
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}