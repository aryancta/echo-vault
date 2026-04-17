"use client"

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Fragment, FragmentRelation } from '@prisma/client'
import { 
  FileText,
  Link as LinkIcon,
  Image,
  Mic,
  MessageCircle
} from 'lucide-react'

interface ConstellationNode {
  id: string
  fragment: Fragment
  x: number
  y: number
  radius: number
  selected: boolean
  dimmed: boolean
}

interface ConstellationConnection {
  source: string
  target: string
  strength: number
  visible: boolean
}

interface ConstellationCanvasProps {
  fragments: Fragment[]
  relations: FragmentRelation[]
  selectedFragmentId?: string
  onFragmentSelect: (fragment: Fragment) => void
  filters: {
    types: string[]
    status: string[]
  }
  className?: string
}

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

const typeColors = {
  text: '#3B82F6',     // blue
  link: '#10B981',     // green  
  image: '#8B5CF6',    // purple
  voice: '#F59E0B',    // yellow
  conversation: '#06B6D4', // cyan
}

export function ConstellationCanvas({
  fragments,
  relations,
  selectedFragmentId,
  onFragmentSelect,
  filters,
  className = ''
}: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [nodes, setNodes] = useState<ConstellationNode[]>([])
  const [connections, setConnections] = useState<ConstellationConnection[]>([])
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  // Update dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setDimensions({
          width: Math.max(800, rect.width),
          height: Math.max(600, rect.height)
        })
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  // Generate node positions and connections
  useEffect(() => {
    if (fragments.length === 0) return

    // Filter fragments based on current filters
    const filteredFragments = fragments.filter(fragment => {
      if (filters.types.length > 0 && !filters.types.includes(fragment.type)) return false
      if (filters.status.length > 0 && !filters.status.includes(fragment.status)) return false
      return true
    })

    // Generate nodes with positions
    const newNodes: ConstellationNode[] = filteredFragments.map((fragment, index) => {
      // Use a simple spiral layout for demo purposes
      // In a real app, you might use force-directed layout or clustering algorithms
      const angle = (index / filteredFragments.length) * Math.PI * 4
      const distance = 50 + (index % 3) * 80
      const centerX = dimensions.width / 2
      const centerY = dimensions.height / 2
      
      return {
        id: fragment.id,
        fragment,
        x: centerX + Math.cos(angle) * distance + (Math.random() - 0.5) * 100,
        y: centerY + Math.sin(angle) * distance + (Math.random() - 0.5) * 100,
        radius: 4 + fragment.importanceScore * 8, // Size based on importance
        selected: fragment.id === selectedFragmentId,
        dimmed: selectedFragmentId ? fragment.id !== selectedFragmentId : false
      }
    })

    // Generate connections from relations
    const newConnections: ConstellationConnection[] = relations
      .filter(relation => {
        const sourceExists = newNodes.some(n => n.id === relation.sourceFragmentId)
        const targetExists = newNodes.some(n => n.id === relation.targetFragmentId)
        return sourceExists && targetExists
      })
      .map(relation => ({
        source: relation.sourceFragmentId,
        target: relation.targetFragmentId,
        strength: relation.score,
        visible: true
      }))

    setNodes(newNodes)
    setConnections(newConnections)
  }, [fragments, relations, selectedFragmentId, dimensions, filters])

  // Handle canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = dimensions.width
    canvas.height = dimensions.height

    // Clear canvas
    ctx.clearRect(0, 0, dimensions.width, dimensions.height)

    // Draw connections first (behind nodes)
    connections.forEach(connection => {
      const sourceNode = nodes.find(n => n.id === connection.source)
      const targetNode = nodes.find(n => n.id === connection.target)
      
      if (!sourceNode || !targetNode) return

      ctx.strokeStyle = `rgba(139, 92, 246, ${connection.strength * 0.3})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(sourceNode.x, sourceNode.y)
      ctx.lineTo(targetNode.x, targetNode.y)
      ctx.stroke()
    })

    // Draw nodes
    nodes.forEach(node => {
      const color = typeColors[node.fragment.type as keyof typeof typeColors] || '#8B5CF6'
      const alpha = node.dimmed ? 0.3 : node.selected ? 1 : 0.8
      const size = node.radius * (node.selected ? 1.5 : hoveredNode === node.id ? 1.2 : 1)

      // Outer glow for selected/hovered nodes
      if (node.selected || hoveredNode === node.id) {
        ctx.shadowColor = color
        ctx.shadowBlur = 20
      } else {
        ctx.shadowBlur = 0
      }

      // Draw node
      ctx.fillStyle = color + Math.round(alpha * 255).toString(16).padStart(2, '0')
      ctx.beginPath()
      ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
      ctx.fill()

      // Reset shadow
      ctx.shadowBlur = 0
    })
  }, [nodes, connections, hoveredNode])

  // Handle mouse events
  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Find node under cursor
    const nodeUnderCursor = nodes.find(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2)
      return distance <= node.radius * 2
    })

    setHoveredNode(nodeUnderCursor?.id || null)
    canvas.style.cursor = nodeUnderCursor ? 'pointer' : 'default'
  }

  const handleMouseClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Find clicked node
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2)
      return distance <= node.radius * 2
    })

    if (clickedNode) {
      onFragmentSelect(clickedNode.fragment)
    }
  }

  return (
    <div ref={containerRef} className={`relative h-full w-full ${className}`}>
      <motion.canvas
        ref={canvasRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        onMouseMove={handleMouseMove}
        onClick={handleMouseClick}
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.05) 0%, transparent 70%)'
        }}
      />
      
      {/* Node count indicator */}
      {nodes.length > 0 && (
        <div className="absolute top-4 left-4 glass px-3 py-2 rounded-lg">
          <span className="text-sm text-white/70">
            {nodes.length} fragment{nodes.length !== 1 ? 's' : ''} visible
          </span>
        </div>
      )}

      {/* Empty state */}
      {fragments.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="h-16 w-16 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-cyan-400/20 rounded-2xl flex items-center justify-center">
              <FileText className="h-8 w-8 text-purple-400" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">
              No Fragments in Constellation
            </h3>
            <p className="text-white/60">
              Capture your first fragment to begin building your constellation
            </p>
          </div>
        </div>
      )}
    </div>
  )
}