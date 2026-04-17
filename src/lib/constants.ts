/**
 * Application constants, copy, and configuration
 */

export const APP_NAME = 'EchoVault'
export const APP_DESCRIPTION = 'Rediscover lost ideas, memories, and connections in a living constellation'

// Theme and visual constants
export const THEME = {
  colors: {
    cosmic: {
      void: '#0D1117',
      space: '#161B22', 
      surface: '#21262D',
      glow: '#8B5CF6',
      cyan: '#06B6D4',
      gold: '#F59E0B',
      violet: '#A78BFA',
    }
  },
  animations: {
    durations: {
      fast: 150,
      normal: 300,
      slow: 500,
    }
  }
} as const

// Fragment types and their metadata
export const FRAGMENT_TYPES = {
  text: {
    label: 'Text Note',
    icon: 'FileText',
    description: 'Ideas, thoughts, and written content',
    color: 'text-blue-400'
  },
  link: {
    label: 'Link',
    icon: 'Link',
    description: 'Articles, resources, and bookmarks',
    color: 'text-green-400'
  },
  image: {
    label: 'Image',
    icon: 'Image',
    description: 'Screenshots, photos, and visual content',
    color: 'text-purple-400'
  },
  voice: {
    label: 'Voice Note',
    icon: 'Mic',
    description: 'Recorded thoughts and voice memos',
    color: 'text-yellow-400'
  },
  conversation: {
    label: 'Conversation',
    icon: 'MessageCircle',
    description: 'Discussions, threads, and exchanges',
    color: 'text-cyan-400'
  }
} as const

// User preference options
export const RESURFACING_FREQUENCIES = [
  { value: 'hourly', label: 'Every few hours', description: 'For active discovery' },
  { value: 'daily', label: 'Daily', description: 'Balanced rediscovery' },
  { value: 'weekly', label: 'Weekly', description: 'Gentle reminders' }
] as const

// Onboarding copy and content
export const ONBOARDING = {
  steps: [
    {
      title: 'Welcome to EchoVault',
      subtitle: 'Transform your saved content into a living constellation of rediscovery',
      description: 'Instead of letting ideas disappear into digital oblivion, EchoVault helps you rediscover them at just the right moment.'
    },
    {
      title: 'What do you usually save?',
      subtitle: 'Help us understand your content patterns',
      description: 'Choose the types of fragments you tend to save most often. This helps us personalize your rediscovery experience.'
    },
    {
      title: 'How often should we resurface content?',
      subtitle: 'Set your discovery rhythm',
      description: 'We\'ll gently surface forgotten fragments based on context and timing. You can adjust this anytime in settings.'
    }
  ]
} as const

// Landing page copy
export const LANDING_COPY = {
  hero: {
    headline: 'Rediscover Your Lost Digital Treasures',
    subheadline: 'Transform scattered saves into a living constellation where forgotten ideas resurface at the perfect moment',
    cta: 'Enter EchoVault',
    secondaryCta: 'View Design Process'
  },
  features: [
    {
      title: 'Capture Everything',
      description: 'Save text, links, images, and voice notes. Your fragments automatically get organized and tagged.',
      icon: 'Plus'
    },
    {
      title: 'Smart Rediscovery',
      description: 'Context-aware cards resurface forgotten content exactly when you need it most.',
      icon: 'Eye'
    },
    {
      title: 'Visual Connections',
      description: 'Explore your knowledge as a beautiful constellation where related ideas cluster and glow.',
      icon: 'Sparkles'
    }
  ],
  social_proof: {
    stat: '89%',
    description: 'of knowledge workers save content they never revisit'
  }
} as const

// Error messages and user feedback
export const MESSAGES = {
  errors: {
    general: 'Something went wrong. Please try again.',
    network: 'Connection error. Check your internet and try again.',
    notFound: 'Content not found.',
    unauthorized: 'You don\'t have permission to do that.',
    validation: 'Please check your input and try again.',
    upload: 'Failed to upload file. Please try again.',
  },
  success: {
    fragmentCreated: 'Fragment captured successfully!',
    fragmentUpdated: 'Fragment updated.',
    fragmentDeleted: 'Fragment archived.',
    settingsSaved: 'Settings saved.',
    actionCompleted: 'Action completed.',
  },
  loading: {
    fragments: 'Loading your constellation...',
    search: 'Searching through your fragments...',
    processing: 'Processing...',
  }
} as const

// API configuration
export const API_CONFIG = {
  endpoints: {
    fragments: '/api/fragments',
    rediscoveries: '/api/rediscoveries',
    search: '/api/search',
    timeline: '/api/timeline',
    research: '/api/research',
    mockAI: '/api/mock-ai'
  },
  limits: {
    fragments: 100,
    searchResults: 20,
    rediscoveryCards: 10,
    timelineEvents: 50
  }
} as const

// Constellation visualization constants
export const CONSTELLATION = {
  canvas: {
    minWidth: 800,
    minHeight: 600,
    padding: 50
  },
  nodes: {
    minRadius: 4,
    maxRadius: 12,
    defaultRadius: 6,
    glowRadius: 20,
    selectedRadius: 15
  },
  connections: {
    minOpacity: 0.1,
    maxOpacity: 0.6,
    selectedOpacity: 0.8,
    animationDuration: 300
  },
  colors: {
    node: {
      default: '#8B5CF6',
      hover: '#A78BFA',
      selected: '#F59E0B',
      dimmed: '#4B5563'
    },
    connection: {
      default: '#6B7280',
      strong: '#8B5CF6',
      selected: '#F59E0B'
    }
  }
} as const

// Search and discovery constants
export const SEARCH = {
  minQueryLength: 2,
  maxSuggestions: 5,
  placeholders: [
    'What are you trying to remember?',
    'Search your constellation...',
    'Find a forgotten fragment...',
    'Recover lost ideas...'
  ],
  emptyStatePrompts: [
    'Try searching for a keyword or topic',
    'Look for content by type (link, image, voice)',
    'Search by when you saved it (last week, morning)',
    'Find fragments by emotional tone (excited, worried, inspired)'
  ]
} as const

// Demo and development constants
export const DEMO = {
  userEmail: 'demo@echovault.com',
  defaultUsername: 'Demo User',
  sampleSearchQueries: [
    'morning routine',
    'design inspiration',
    'hackathon ideas',
    'user research',
    'constellation',
    'productivity tips'
  ]
} as const