"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Filter,
  X,
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle,
  CheckCircle2,
  Clock,
  Archive
} from 'lucide-react'
import { FRAGMENT_TYPES } from '@/lib/constants'

interface FilterBarProps {
  filters: {
    types: string[]
    status: string[]
  }
  onFiltersChange: (filters: { types: string[]; status: string[] }) => void
  fragmentCounts: Record<string, number>
}

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

const statusIcons = {
  active: CheckCircle2,
  snoozed: Clock,
  archived: Archive,
}

const statusLabels = {
  active: 'Active',
  snoozed: 'Snoozed',
  archived: 'Archived',
}

const statusColors = {
  active: 'text-green-400',
  snoozed: 'text-yellow-400',
  archived: 'text-gray-400',
}

export function FilterBar({ filters, onFiltersChange, fragmentCounts }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleTypeToggle = (type: string) => {
    const newTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type]
    
    onFiltersChange({
      ...filters,
      types: newTypes
    })
  }

  const handleStatusToggle = (status: string) => {
    const newStatuses = filters.status.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...filters.status, status]
    
    onFiltersChange({
      ...filters,
      status: newStatuses
    })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      types: [],
      status: []
    })
  }

  const hasActiveFilters = filters.types.length > 0 || filters.status.length > 0

  return (
    <div className="relative">
      {/* Filter Toggle Button */}
      <div className="flex items-center gap-3 mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`border-white/20 text-white hover:bg-white/10 ${isExpanded ? 'bg-white/10' : ''}`}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2 bg-purple-500/20 text-purple-300">
              {filters.types.length + filters.status.length}
            </Badge>
          )}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-white/60 hover:text-white hover:bg-white/10"
          >
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        )}
      </div>

      {/* Expanded Filter Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mb-6"
          >
            <Card className="glass p-6">
              <div className="space-y-6">
                {/* Fragment Types */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">
                    Fragment Types
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(FRAGMENT_TYPES).map(([type, config]) => {
                      const Icon = typeIcons[type as keyof typeof typeIcons]
                      const isSelected = filters.types.includes(type)
                      const count = fragmentCounts[`type_${type}`] || 0
                      
                      return (
                        <button
                          key={type}
                          onClick={() => handleTypeToggle(type)}
                          disabled={count === 0}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all ${
                            isSelected
                              ? 'border-purple-400 bg-purple-500/20 text-white'
                              : count > 0
                              ? 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10'
                              : 'border-white/10 bg-white/5 text-white/40 cursor-not-allowed'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{config.label}</span>
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${
                              isSelected 
                                ? 'bg-purple-400/30 text-purple-200' 
                                : 'bg-white/10 text-white/60'
                            }`}
                          >
                            {count}
                          </Badge>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Status Filters */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">
                    Status
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(statusLabels).map(([status, label]) => {
                      const Icon = statusIcons[status as keyof typeof statusIcons]
                      const color = statusColors[status as keyof typeof statusColors]
                      const isSelected = filters.status.includes(status)
                      const count = fragmentCounts[`status_${status}`] || 0
                      
                      return (
                        <button
                          key={status}
                          onClick={() => handleStatusToggle(status)}
                          disabled={count === 0}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all ${
                            isSelected
                              ? 'border-purple-400 bg-purple-500/20 text-white'
                              : count > 0
                              ? 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10'
                              : 'border-white/10 bg-white/5 text-white/40 cursor-not-allowed'
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${isSelected ? 'text-white' : color}`} />
                          <span>{label}</span>
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${
                              isSelected 
                                ? 'bg-purple-400/30 text-purple-200' 
                                : 'bg-white/10 text-white/60'
                            }`}
                          >
                            {count}
                          </Badge>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filters Display */}
      {hasActiveFilters && !isExpanded && (
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.types.map(type => (
            <Badge
              key={`type-${type}`}
              variant="secondary"
              className="bg-purple-500/20 text-purple-300 cursor-pointer hover:bg-purple-500/30"
              onClick={() => handleTypeToggle(type)}
            >
              {FRAGMENT_TYPES[type as keyof typeof FRAGMENT_TYPES].label}
              <X className="h-3 w-3 ml-1" />
            </Badge>
          ))}
          {filters.status.map(status => (
            <Badge
              key={`status-${status}`}
              variant="secondary"
              className="bg-cyan-500/20 text-cyan-300 cursor-pointer hover:bg-cyan-500/30"
              onClick={() => handleStatusToggle(status)}
            >
              {statusLabels[status as keyof typeof statusLabels]}
              <X className="h-3 w-3 ml-1" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}