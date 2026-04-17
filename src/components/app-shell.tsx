"use client"

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Home, 
  Eye, 
  Search, 
  Settings, 
  Plus,
  Sparkles,
  Clock,
  BookOpen
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { APP_NAME } from '@/lib/constants'

interface AppShellProps {
  children: React.ReactNode
  showSidebar?: boolean
}

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    name: 'Constellation',
    href: '/vault',
    icon: Sparkles,
  },
  {
    name: 'Rediscover',
    href: '/rediscover',
    icon: Eye,
  },
  {
    name: 'Search',
    href: '/search',
    icon: Search,
  },
  {
    name: 'Timeline',
    href: '/timeline',
    icon: Clock,
  },
  {
    name: 'Research',
    href: '/research',
    icon: BookOpen,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]

export function AppShell({ children, showSidebar = true }: AppShellProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (!showSidebar) {
    return <>{children}</>
  }

  return (
    <div className="flex h-screen bg-cosmic-void">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarOpen ? 256 : 72,
        }}
        className="relative flex flex-col border-r border-white/10 bg-cosmic-space/50 backdrop-blur-sm"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <motion.span
            initial={false}
            animate={{
              opacity: sidebarOpen ? 1 : 0,
              width: sidebarOpen ? 'auto' : 0,
            }}
            className="overflow-hidden whitespace-nowrap text-lg font-semibold text-white"
          >
            {APP_NAME}
          </motion.span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  size={sidebarOpen ? "default" : "icon"}
                  className={cn(
                    "w-full justify-start text-white/70 hover:text-white hover:bg-white/10",
                    isActive && "bg-white/10 text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: sidebarOpen ? 1 : 0,
                      width: sidebarOpen ? 'auto' : 0,
                    }}
                    className="ml-2 overflow-hidden whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Collapse toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="m-2 text-white/70 hover:text-white"
        >
          <motion.div
            initial={false}
            animate={{ rotate: sidebarOpen ? 180 : 0 }}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.div>
        </Button>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 bg-cosmic-space/30 backdrop-blur-sm px-6 py-4">
          <div className="flex-1" />
          
          {/* Quick actions */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Capture
            </Button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  )
}