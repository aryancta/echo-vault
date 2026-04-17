import { Fragment, RediscoveryCard, TimelineEvent, FragmentRelation, UserProfile, ResearchInsight, IterationNote } from '@prisma/client'

// Extended database types with relations
export interface FragmentWithRelations extends Fragment {
  sourceRelations: (FragmentRelation & {
    targetFragment: Fragment
  })[]
  targetRelations: (FragmentRelation & {
    sourceFragment: Fragment
  })[]
  rediscoveryCards: RediscoveryCard[]
}

export interface RediscoveryCardWithFragment extends RediscoveryCard {
  fragment: Fragment
}

export interface TimelineEventWithFragment extends TimelineEvent {
  fragment?: Fragment | null
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  limit: number
  offset: number
  hasMore: boolean
}

// Fragment-related types
export type FragmentType = 'text' | 'link' | 'image' | 'voice' | 'conversation'
export type FragmentStatus = 'active' | 'archived' | 'snoozed'

export interface CreateFragmentRequest {
  type: FragmentType
  title?: string
  content: string
  sourceUrl?: string
  metadata?: Record<string, any>
  capturedAt?: string
}

export interface UpdateFragmentRequest {
  title?: string
  content?: string
  tags?: string
  status?: FragmentStatus
  notes?: string
}

export interface FragmentSearchResult {
  fragment: Fragment
  score: number
  matchedFields: string[]
  snippet: string
}

// Rediscovery types
export type RediscoveryStatus = 'pending' | 'opened' | 'snoozed' | 'dismissed' | 'saved_today'
export type RediscoveryAction = 'open' | 'snooze' | 'dismiss' | 'save_today'

export interface RediscoveryActionRequest {
  action: RediscoveryAction
  note?: string
}

// Search types
export interface SearchQuery {
  q: string
  type?: FragmentType
  status?: FragmentStatus
  tags?: string[]
  limit?: number
  offset?: number
}

export interface SearchResult {
  fragment: Fragment
  score: number
  reasons: string[]
  snippet: string
}

// Timeline types
export type TimelineEventType = 'captured' | 'resurfaced' | 'opened' | 'snoozed' | 'archived' | 'updated' | 'saved_today' | 'dismissed'

export interface TimelineGroup {
  date: string
  displayDate: string
  events: TimelineEventWithFragment[]
}

// Constellation visualization types
export interface ConstellationNode {
  id: string
  fragment: Fragment
  x: number
  y: number
  radius: number
  selected: boolean
  dimmed: boolean
  connections: ConstellationConnection[]
}

export interface ConstellationConnection {
  source: string
  target: string
  strength: number
  visible: boolean
  relation: FragmentRelation
}

export interface ConstellationFilter {
  types: FragmentType[]
  status: FragmentStatus[]
  tags: string[]
  dateRange?: {
    start: Date
    end: Date
  }
}

// User preferences and settings
export type ResurfacingFrequency = 'hourly' | 'daily' | 'weekly'
export type ThemePreference = 'light' | 'dark' | 'system'

export interface UserPreferences {
  theme: ThemePreference
  resurfacingFrequency: ResurfacingFrequency
  preferredFragmentTypes: FragmentType[]
  onboardingCompleted: boolean
}

export interface OnboardingState {
  currentStep: number
  preferences: Partial<UserPreferences>
  completed: boolean
}

// Component prop types
export interface FragmentCardProps {
  fragment: Fragment
  selected?: boolean
  onClick?: () => void
  onAction?: (action: string) => void
  compact?: boolean
  showActions?: boolean
}

export interface RediscoveryCardProps {
  card: RediscoveryCardWithFragment
  onAction: (action: RediscoveryAction, note?: string) => void
}

export interface ConstellationCanvasProps {
  fragments: Fragment[]
  relations: FragmentRelation[]
  selectedFragmentId?: string
  onFragmentSelect: (fragment: Fragment) => void
  filters: ConstellationFilter
  className?: string
}

// Hook return types
export interface UseFragmentsResult {
  fragments: Fragment[]
  loading: boolean
  error: string | null
  refetch: () => void
  createFragment: (data: CreateFragmentRequest) => Promise<Fragment>
  updateFragment: (id: string, data: UpdateFragmentRequest) => Promise<Fragment>
  deleteFragment: (id: string) => Promise<void>
}

export interface UseRediscoveriesResult {
  cards: RediscoveryCardWithFragment[]
  loading: boolean
  error: string | null
  refetch: () => void
  performAction: (cardId: string, action: RediscoveryAction, note?: string) => Promise<void>
}

export interface UseSearchResult {
  query: string
  results: SearchResult[]
  loading: boolean
  error: string | null
  search: (query: string) => void
  clearSearch: () => void
}

// Research and iteration types (for the showcase page)
export interface ResearchInsightWithType extends ResearchInsight {
  type?: 'insight' | 'quote' | 'stat'
}

export interface IterationComparison {
  title: string
  before: {
    description: string
    image?: string
  }
  after: {
    description: string
    image?: string
  }
  reason: string
}

// Utility types
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>
export type NonNullable<T> = T extends null | undefined ? never : T

// Form types
export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface OnboardingFormData {
  name?: string
  preferredFragmentTypes: FragmentType[]
  resurfacingFrequency: ResurfacingFrequency
}

export interface SettingsFormData {
  theme: ThemePreference
  resurfacingFrequency: ResurfacingFrequency
  preferredFragmentTypes: FragmentType[]
}

// Error types
export interface AppError {
  code: string
  message: string
  details?: Record<string, any>
}

export interface ValidationError extends AppError {
  field: string
}

// Analytics and metrics types (for dashboard)
export interface DashboardStats {
  totalFragments: number
  activeFragments: number
  archivedFragments: number
  rediscoveriesThisWeek: number
  connectionsFound: number
  lastCaptured?: Date
  streakDays: number
}

export interface ActivityMetrics {
  capturedToday: number
  rediscoveredToday: number
  actionsToday: number
  weeklyTrend: number
}