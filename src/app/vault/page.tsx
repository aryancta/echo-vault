"use client"

import { useState, useEffect, useMemo } from 'react'
import { AppShell } from '@/components/app-shell'
import { ConstellationCanvas } from '@/components/vault/constellation-canvas'
import { FilterBar } from '@/components/vault/filter-bar'
import { NodeDetailDrawer } from '@/components/vault/node-detail-drawer'
import { useFragments } from '@/hooks/use-fragments'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { Fragment, FragmentRelation } from '@prisma/client'
import { Sparkles, Plus, Search, RotateCcw } from 'lucide-react'

export default function VaultPage() {
  const { fragments, loading, error } = useFragments()
  const [selectedFragment, setSelectedFragment] = useState<Fragment | null>(null)
  const [relations, setRelations] = useState<FragmentRelation[]>([])
  const [filters, setFilters] = useState({
    types: [] as string[],
    status: [] as string[]
  })

  // Calculate fragment counts for filter bar
  const fragmentCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    
    // Count by type
    fragments.forEach(fragment => {
      counts[`type_${fragment.type}`] = (counts[`type_${fragment.type}`] || 0) + 1
    })
    
    // Count by status
    fragments.forEach(fragment => {
      counts[`status_${fragment.status}`] = (counts[`status_${fragment.status}`] || 0) + 1
    })
    
    return counts
  }, [fragments])

  // Load fragment relations (mock for now)
  useEffect(() => {
    // In a real app, this would fetch relations from the API
    // For now, we'll create some mock relations based on fragment data
    if (fragments.length === 0) return

    const mockRelations: FragmentRelation[] = []
    
    // Create some mock relations between fragments
    for (let i = 0; i < fragments.length - 1; i++) {
      for (let j = i + 1; j < Math.min(i + 3, fragments.length); j++) {
        const fragment1 = fragments[i]
        const fragment2 = fragments[j]
        
        // Simple similarity based on shared tags
        const tags1 = fragment1.tags ? fragment1.tags.split(',').map(t => t.trim().toLowerCase()) : []
        const tags2 = fragment2.tags ? fragment2.tags.split(',').map(t => t.trim().toLowerCase()) : []
        const sharedTags = tags1.filter(tag => tags2.includes(tag))
        
        if (sharedTags.length > 0 || Math.random() > 0.7) {
          mockRelations.push({
            id: `${fragment1.id}-${fragment2.id}`,
            sourceFragmentId: fragment1.id,
            targetFragmentId: fragment2.id,
            relationType: sharedTags.length > 0 ? 'shared_topic' : 'similar_phrase',
            score: Math.max(0.3, sharedTags.length * 0.3 + Math.random() * 0.4),
            reason: sharedTags.length > 0 
              ? `Share topics: ${sharedTags.slice(0, 2).join(', ')}`
              : 'Similar content patterns',
            createdAt: new Date()
          })
        }
      }
    }
    
    setRelations(mockRelations)
  }, [fragments])

  const handleFragmentSelect = (fragment: Fragment) => {
    setSelectedFragment(fragment)
  }

  const handleCloseDrawer = () => {
    setSelectedFragment(null)
  }

  const handleFragmentAction = (action: string, fragment: Fragment) => {
    console.log('Fragment action:', action, fragment.title)
    // Handle actions like open, edit, save_today, archive
    if (action === 'open') {
      // Open fragment in detail view or external app
    } else if (action === 'edit') {
      // Open edit modal
    } else if (action === 'save_today') {
      // Add to today's saved items
    } else if (action === 'archive') {
      // Archive the fragment
    }
  }

  const resetView = () => {
    setFilters({ types: [], status: [] })
    setSelectedFragment(null)
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Constellation Vault
                </h1>
                <p className="text-white/60 text-sm">
                  Explore your fragments as a living constellation of connected ideas
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={resetView}
                className="border-white/20 text-white hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset View
              </Button>
              
              <Button 
                size="sm"
                className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
              >
                <Plus className="h-4 w-4 mr-2" />
                Capture
              </Button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="px-6 pt-6">
          <FilterBar
            filters={filters}
            onFiltersChange={setFilters}
            fragmentCounts={fragmentCounts}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 relative overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="h-8 w-8 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-white/60">Loading constellation...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-red-400 mb-4">Failed to load fragments: {error}</p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Retry
                </Button>
              </div>
            </div>
          ) : (
            <div className="h-full">
              <ConstellationCanvas
                fragments={fragments}
                relations={relations}
                selectedFragmentId={selectedFragment?.id}
                onFragmentSelect={handleFragmentSelect}
                filters={filters}
                className="h-full"
              />
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="px-6 py-3 border-t border-white/10 bg-cosmic-space/50">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6 text-white/60">
              <span>
                {fragments.length} fragment{fragments.length !== 1 ? 's' : ''}
              </span>
              <span>
                {relations.length} connection{relations.length !== 1 ? 's' : ''}
              </span>
              {(filters.types.length > 0 || filters.status.length > 0) && (
                <span className="text-purple-300">
                  {filters.types.length + filters.status.length} filter{filters.types.length + filters.status.length !== 1 ? 's' : ''} active
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-white/60 hover:text-white hover:bg-white/10"
              >
                <Search className="h-4 w-4 mr-2" />
                Search Vault
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Fragment Detail Drawer */}
      <AnimatePresence>
        {selectedFragment && (
          <NodeDetailDrawer
            fragment={selectedFragment}
            relations={relations.filter(r => 
              r.sourceFragmentId === selectedFragment.id || 
              r.targetFragmentId === selectedFragment.id
            )}
            onClose={handleCloseDrawer}
            onAction={handleFragmentAction}
          />
        )}
      </AnimatePresence>
    </AppShell>
  )
}