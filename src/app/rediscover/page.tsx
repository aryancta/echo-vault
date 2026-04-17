"use client"

import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRediscoveries } from '@/hooks/use-rediscoveries'
import { motion } from 'framer-motion'
import { 
  Eye,
  Clock,
  ExternalLink,
  MoreHorizontal,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  Lightbulb,
  Star,
  Sparkles
} from 'lucide-react'
import { timeAgo, truncateText } from '@/lib/utils'
import { RediscoveryAction } from '@/lib/types'

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

export default function RediscoverPage() {
  const { cards, loading, error, performAction } = useRediscoveries()

  const handleAction = async (cardId: string, action: RediscoveryAction) => {
    try {
      await performAction(cardId, action)
    } catch (error) {
      console.error('Failed to perform action:', error)
    }
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center">
                <Eye className="h-6 w-6 text-purple-400" />
              </div>
              <h1 className="text-2xl font-bold text-white">
                Rediscovery Feed
              </h1>
            </div>
            <p className="text-white/60 max-w-2xl mx-auto">
              Forgotten fragments resurface at just the right moment, when context suggests they matter most
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6">
            {loading && (
              <div className="text-center py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="h-8 w-8 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-white/60">Loading rediscoveries...</p>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <p className="text-red-400">Failed to load rediscoveries: {error}</p>
              </div>
            )}

            {!loading && !error && cards.length === 0 && (
              <div className="text-center py-12">
                <div className="h-16 w-16 mx-auto mb-6 bg-gradient-to-br from-gray-500/20 to-gray-400/20 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  No Rediscoveries Available
                </h3>
                <p className="text-white/60 mb-6">
                  Capture more fragments and they'll start resurfacing based on your context and timing
                </p>
                <Button className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500">
                  Capture Fragment
                </Button>
              </div>
            )}

            {cards.length > 0 && (
              <>
                {/* Why Now Panel */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8"
                >
                  <Card className="glass p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-400/20 flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <h2 className="font-medium text-white mb-2">
                          Why these fragments are resurfacing now
                        </h2>
                        <p className="text-sm text-white/70 leading-relaxed">
                          EchoVault has identified these forgotten fragments as potentially relevant to your current context, 
                          recent activity patterns, and optimal rediscovery timing. Each resurfaces with a specific reason 
                          and confidence level to help you decide what's worth revisiting.
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Rediscovery Cards */}
                <div className="space-y-6">
                  {cards.map((card, index) => {
                    const Icon = typeIcons[card.fragment.type as keyof typeof typeIcons]
                    
                    return (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="glass p-6 hover:bg-white/10 transition-colors">
                          <div className="space-y-6">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <Badge 
                                  variant="secondary" 
                                  className="bg-purple-500/20 text-purple-300"
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  Resurfaced
                                </Badge>
                                <div className="text-sm text-white/50">
                                  {Math.round(card.confidence * 100)}% relevance
                                </div>
                              </div>
                              <div className="text-xs text-white/40">
                                {timeAgo(card.generatedAt)}
                              </div>
                            </div>

                            {/* Main Content */}
                            <div className="space-y-4">
                              <h2 className="text-lg font-medium text-white leading-relaxed">
                                {card.headline}
                              </h2>
                              
                              <p className="text-white/80 leading-relaxed">
                                {card.reason}
                              </p>
                            </div>

                            {/* Fragment Preview */}
                            <div className="border border-white/10 rounded-lg p-4 bg-white/5">
                              <div className="flex items-start gap-3">
                                <Icon className="h-5 w-5 text-white/60 mt-1 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between mb-2">
                                    <h3 className="font-medium text-white text-sm line-clamp-1">
                                      {card.fragment.title}
                                    </h3>
                                    <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                                      <Badge variant="outline" className="text-xs border-white/20 text-white/60">
                                        {card.fragment.type}
                                      </Badge>
                                      <span className="text-xs text-white/50">
                                        {timeAgo(card.fragment.capturedAt)}
                                      </span>
                                    </div>
                                  </div>
                                  
                                  <p className="text-sm text-white/70 line-clamp-2 mb-3">
                                    {card.fragment.summary}
                                  </p>

                                  {card.fragment.tags && (
                                    <div className="flex flex-wrap gap-1">
                                      {card.fragment.tags.split(',').slice(0, 4).map((tag, tagIndex) => (
                                        <Badge 
                                          key={tagIndex}
                                          variant="outline" 
                                          className="text-xs border-white/20 text-white/50"
                                        >
                                          {tag.trim()}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-3">
                              <Button
                                onClick={() => handleAction(card.id, 'open')}
                                className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Open Fragment
                              </Button>
                              
                              <Button
                                variant="outline"
                                onClick={() => handleAction(card.id, 'save_today')}
                                className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-500/20"
                              >
                                <Star className="h-4 w-4 mr-2" />
                                Save for Today
                              </Button>
                              
                              <Button
                                variant="outline"
                                onClick={() => handleAction(card.id, 'snooze')}
                                className="border-white/20 text-white/70 hover:bg-white/10"
                              >
                                <Clock className="h-4 w-4 mr-2" />
                                Remind Later
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAction(card.id, 'dismiss')}
                                className="border-white/20 text-white/50 hover:bg-white/10"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}