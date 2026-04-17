"use client"

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useFragments } from '@/hooks/use-fragments'
import { useRediscoveries } from '@/hooks/use-rediscoveries'
import { 
  Plus, 
  Eye, 
  Sparkles, 
  Clock,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  TrendingUp,
  Star,
  ArrowRight
} from 'lucide-react'
import { motion } from 'framer-motion'
import { timeAgo, truncateText } from '@/lib/utils'
import Link from 'next/link'

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

const typeColors = {
  text: 'text-blue-400',
  link: 'text-green-400',
  image: 'text-purple-400',
  voice: 'text-yellow-400',
  conversation: 'text-cyan-400',
}

export default function DashboardPage() {
  const { fragments, loading: fragmentsLoading } = useFragments()
  const { cards, loading: cardsLoading, performAction } = useRediscoveries()

  // Calculate stats
  const stats = {
    totalFragments: fragments.length,
    activeFragments: fragments.filter(f => f.status === 'active').length,
    rediscoveriesAvailable: cards.filter(c => c.status === 'pending').length,
    recentActivity: fragments.filter(f => {
      const dayAgo = new Date()
      dayAgo.setDate(dayAgo.getDate() - 1)
      return new Date(f.capturedAt) > dayAgo
    }).length,
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome back</h1>
              <p className="text-white/60">Your constellation is ready to explore</p>
            </div>
            <Button className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500">
              <Plus className="h-4 w-4 mr-2" />
              Capture Fragment
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                title="Fragments"
                value={stats.totalFragments}
                subtitle={`${stats.activeFragments} active`}
                icon={Sparkles}
                color="text-purple-400"
              />
              <StatCard
                title="Rediscoveries"
                value={stats.rediscoveriesAvailable}
                subtitle="ready to explore"
                icon={Eye}
                color="text-cyan-400"
              />
              <StatCard
                title="Recent Activity"
                value={stats.recentActivity}
                subtitle="captured today"
                icon={TrendingUp}
                color="text-green-400"
              />
              <StatCard
                title="Connections"
                value="12"
                subtitle="found this week"
                icon={Star}
                color="text-yellow-400"
              />
            </div>

            {/* Rediscovery cards */}
            {cards.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">
                    Ready to Rediscover
                  </h2>
                  <Link href="/rediscover">
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      View All
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {cards.slice(0, 4).map((card, index) => (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="glass p-6 hover:bg-white/10 transition-colors group">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                              Rediscovered
                            </Badge>
                            <div className="text-xs text-white/50">
                              {Math.round(card.confidence * 100)}% match
                            </div>
                          </div>
                          
                          <div>
                            <h3 className="font-medium text-white mb-2">
                              {card.headline}
                            </h3>
                            <p className="text-sm text-white/70 mb-3">
                              {card.reason}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-white/50">
                              {(() => {
                                const Icon = typeIcons[card.fragment.type as keyof typeof typeIcons]
                                return <Icon className="h-4 w-4" />
                              })()}
                              <span>{truncateText(card.fragment.title, 30)}</span>
                              <span>•</span>
                              <span>{timeAgo(card.fragment.capturedAt)}</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-purple-400/30 text-purple-300 hover:bg-purple-500/20"
                              onClick={() => performAction(card.id, 'open')}
                            >
                              Open
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="border-white/20 text-white/70 hover:bg-white/10"
                              onClick={() => performAction(card.id, 'snooze')}
                            >
                              Later
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Recent fragments */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  Recent Fragments
                </h2>
                <Link href="/vault">
                  <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                    View Constellation
                    <Sparkles className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
              
              {fragmentsLoading ? (
                <div className="text-center py-8 text-white/50">
                  Loading fragments...
                </div>
              ) : fragments.length === 0 ? (
                <Card className="glass p-8 text-center">
                  <div className="space-y-4">
                    <div className="h-16 w-16 mx-auto bg-gradient-to-br from-purple-500/20 to-cyan-400/20 rounded-2xl flex items-center justify-center">
                      <Plus className="h-8 w-8 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white mb-2">
                        Start Building Your Constellation
                      </h3>
                      <p className="text-white/60 mb-6">
                        Capture your first fragment to begin the journey of rediscovery
                      </p>
                      <Button className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500">
                        <Plus className="h-4 w-4 mr-2" />
                        Capture First Fragment
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fragments.slice(0, 6).map((fragment, index) => {
                    const Icon = typeIcons[fragment.type as keyof typeof typeIcons]
                    const colorClass = typeColors[fragment.type as keyof typeof typeColors]
                    
                    return (
                      <motion.div
                        key={fragment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="glass p-4 hover:bg-white/10 transition-colors group cursor-pointer">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <Icon className={`h-5 w-5 ${colorClass}`} />
                              <Badge variant="outline" className="text-xs border-white/20 text-white/60">
                                {fragment.type}
                              </Badge>
                            </div>
                            
                            <div>
                              <h3 className="font-medium text-white text-sm mb-1 line-clamp-2">
                                {fragment.title}
                              </h3>
                              <p className="text-xs text-white/60 line-clamp-2">
                                {fragment.summary}
                              </p>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs text-white/50">
                              <span>{timeAgo(fragment.capturedAt)}</span>
                              {fragment.tags && (
                                <span>
                                  {fragment.tags.split(',').length} tags
                                </span>
                              )}
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color
}: {
  title: string
  value: number | string
  subtitle: string
  icon: any
  color: string
}) {
  return (
    <Card className="glass p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white/60 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white mb-1">{value}</p>
          <p className="text-xs text-white/50">{subtitle}</p>
        </div>
        <div className={`h-10 w-10 rounded-lg bg-gradient-to-br from-current/20 to-current/10 flex items-center justify-center ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  )
}