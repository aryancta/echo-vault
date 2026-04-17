"use client"

import { Fragment, FragmentRelation } from '@prisma/client'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { motion } from 'framer-motion'
import {
  X,
  ExternalLink,
  Edit,
  Archive,
  Clock,
  Star,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  Calendar,
  Tag,
  Sparkles,
  TrendingUp
} from 'lucide-react'
import { timeAgo, formatDateTime } from '@/lib/utils'

interface NodeDetailDrawerProps {
  fragment: Fragment | null
  relations?: FragmentRelation[]
  onClose: () => void
  onAction?: (action: string, fragment: Fragment) => void
}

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

export function NodeDetailDrawer({ fragment, relations = [], onClose, onAction }: NodeDetailDrawerProps) {
  if (!fragment) return null

  const Icon = typeIcons[fragment.type as keyof typeof typeIcons]
  const colorClass = typeColors[fragment.type as keyof typeof typeColors]

  const handleAction = (action: string) => {
    if (onAction) {
      onAction(action, fragment)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-cosmic-space/95 backdrop-blur-xl border-l border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br from-current/20 to-current/10 flex items-center justify-center ${colorClass}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-medium text-white text-sm">Fragment Details</h2>
                <Badge variant="outline" className="text-xs border-white/20 text-white/60 mt-1">
                  {fragment.type}
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <ScrollArea className="flex-1 px-6">
            <div className="space-y-6 py-6">
              {/* Title and Summary */}
              <div className="space-y-3">
                <h1 className="text-lg font-medium text-white leading-tight">
                  {fragment.title}
                </h1>
                <p className="text-white/70 leading-relaxed">
                  {fragment.summary}
                </p>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-white/5 rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Calendar className="h-3 w-3" />
                    <span>Captured</span>
                  </div>
                  <div className="text-sm text-white/80">
                    {timeAgo(fragment.capturedAt)}
                  </div>
                  <div className="text-xs text-white/50">
                    {formatDateTime(fragment.capturedAt)}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <TrendingUp className="h-3 w-3" />
                    <span>Importance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"
                        style={{ width: `${fragment.importanceScore * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-white/60">
                      {Math.round(fragment.importanceScore * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              {fragment.tags && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Tag className="h-4 w-4" />
                    <span>Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {fragment.tags.split(',').map((tag, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs border-white/20 text-white/70"
                      >
                        {tag.trim()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Content */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <FileText className="h-4 w-4" />
                  <span>Content</span>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
                    {fragment.content}
                  </p>
                </div>
              </div>

              {/* Source URL */}
              {fragment.sourceUrl && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <LinkIcon className="h-4 w-4" />
                    <span>Source</span>
                  </div>
                  <a
                    href={fragment.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-cyan-400" />
                      <span className="text-sm text-cyan-400 hover:text-cyan-300 truncate">
                        {fragment.sourceUrl}
                      </span>
                    </div>
                  </a>
                </div>
              )}

              {/* Related Fragments */}
              {relations.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Sparkles className="h-4 w-4" />
                    <span>Connected Fragments ({relations.length})</span>
                  </div>
                  <div className="space-y-2">
                    {relations.slice(0, 5).map((relation) => (
                      <Card key={relation.id} className="glass p-3">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between">
                            <span className="text-sm text-white/80 leading-tight">
                              Connected fragment
                            </span>
                            <Badge variant="secondary" className="text-xs bg-purple-500/20 text-purple-300">
                              {Math.round(relation.score * 100)}% similarity
                            </Badge>
                          </div>
                          <p className="text-xs text-white/60">
                            {relation.reason}
                          </p>
                        </div>
                      </Card>
                    ))}
                    
                    {relations.length > 5 && (
                      <p className="text-xs text-white/50 text-center pt-2">
                        +{relations.length - 5} more connections
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Last Seen */}
              {fragment.lastSeenAt && (
                <div className="space-y-1 p-4 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Clock className="h-3 w-3" />
                    <span>Last seen {timeAgo(fragment.lastSeenAt)}</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Actions */}
          <div className="p-6 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => handleAction('open')}
                className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open
              </Button>
              
              <Button
                variant="outline"
                onClick={() => handleAction('edit')}
                className="border-white/20 text-white/80 hover:bg-white/10"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>

              <Button
                variant="outline"
                onClick={() => handleAction('save_today')}
                className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-500/20"
              >
                <Star className="h-4 w-4 mr-2" />
                Save Today
              </Button>

              <Button
                variant="outline"
                onClick={() => handleAction('archive')}
                className="border-gray-400/30 text-gray-400 hover:bg-gray-500/20"
              >
                <Archive className="h-4 w-4 mr-2" />
                Archive
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}