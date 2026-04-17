"use client"

import { useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useSearch } from '@/hooks/use-search'
import { motion } from 'framer-motion'
import { 
  Search,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  Sparkles,
  Clock
} from 'lucide-react'
import { timeAgo, truncateText } from '@/lib/utils'
import { SEARCH } from '@/lib/constants'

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

export default function SearchPage() {
  const { query, results, loading, error, search, clearSearch } = useSearch()
  const [inputValue, setInputValue] = useState('')

  const handleSearch = (value: string) => {
    setInputValue(value)
    if (value.trim().length >= SEARCH.minQueryLength) {
      search(value)
    } else if (value.trim().length === 0) {
      clearSearch()
    }
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">
                Memory Recovery
              </h1>
              <p className="text-white/60">
                Search through your constellation to recover forgotten fragments
              </p>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
              <Input
                value={inputValue}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={SEARCH.placeholders[Math.floor(Math.random() * SEARCH.placeholders.length)]}
                className="pl-12 pr-4 py-6 text-lg bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-purple-400 focus:ring-purple-400/20"
              />
            </div>
          </div>
        </div>

        {/* Search Results */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6">
            {loading && (
              <div className="text-center py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="h-8 w-8 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-white/60">Searching through your constellation...</p>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <p className="text-red-400">Search failed: {error}</p>
              </div>
            )}

            {!loading && !error && query && results.length === 0 && (
              <div className="text-center py-12">
                <div className="h-16 w-16 mx-auto mb-6 bg-gradient-to-br from-gray-500/20 to-gray-400/20 rounded-2xl flex items-center justify-center">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  No matches found
                </h3>
                <p className="text-white/60 mb-6">
                  No fragments match your search for "{query}"
                </p>
                <div className="space-y-2 max-w-md mx-auto">
                  <p className="text-sm text-white/50">Try searching for:</p>
                  {SEARCH.emptyStatePrompts.map((prompt, index) => (
                    <p key={index} className="text-sm text-white/40">
                      • {prompt}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {!loading && !error && !query && (
              <div className="text-center py-12">
                <div className="h-16 w-16 mx-auto mb-6 bg-gradient-to-br from-purple-500/20 to-cyan-400/20 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Search Your Constellation
                </h3>
                <p className="text-white/60 mb-6">
                  Enter a keyword, phrase, or topic to find forgotten fragments
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-lg mx-auto">
                  {SEARCH.placeholders.map((placeholder, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(placeholder.replace('Search your constellation...', 'constellation').replace('What are you trying to remember?', 'morning routine'))}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-purple-400/50 rounded-lg text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {placeholder.includes('?') ? 'morning routine' : placeholder.replace(/[^\w\s]/g, '').trim() || 'constellation'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {results.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-medium text-white">
                      Search Results
                    </h2>
                    <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                      {results.length} found
                    </Badge>
                  </div>
                  <p className="text-sm text-white/50">
                    for "{query}"
                  </p>
                </div>

                <div className="space-y-4">
                  {results.map((result, index) => {
                    const Icon = typeIcons[result.fragment.type as keyof typeof typeIcons]
                    const colorClass = typeColors[result.fragment.type as keyof typeof typeColors]
                    
                    return (
                      <motion.div
                        key={result.fragment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="glass p-6 hover:bg-white/10 transition-colors cursor-pointer">
                          <div className="space-y-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3 flex-1">
                                <Icon className={`h-5 w-5 ${colorClass} flex-shrink-0`} />
                                <div className="min-w-0 flex-1">
                                  <h3 className="font-medium text-white mb-1 line-clamp-2">
                                    {result.fragment.title}
                                  </h3>
                                  <p className="text-sm text-white/70 line-clamp-2 mb-2">
                                    {result.snippet}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-4">
                                <Badge 
                                  variant="outline" 
                                  className="text-xs border-white/20 text-white/60"
                                >
                                  {Math.round(result.score * 100)}% match
                                </Badge>
                                <div className="flex items-center gap-1 text-xs text-white/50">
                                  <Clock className="h-3 w-3" />
                                  <span>{timeAgo(result.fragment.capturedAt)}</span>
                                </div>
                              </div>
                            </div>

                            {result.reasons.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {result.reasons.map((reason, reasonIndex) => (
                                  <Badge 
                                    key={reasonIndex}
                                    variant="secondary" 
                                    className="text-xs bg-cyan-500/20 text-cyan-300"
                                  >
                                    {reason}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            {result.fragment.tags && (
                              <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                                {result.fragment.tags.split(',').slice(0, 5).map((tag, tagIndex) => (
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
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}