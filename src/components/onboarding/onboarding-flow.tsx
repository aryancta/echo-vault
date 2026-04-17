"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Progress } from '@/components/ui/progress'
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  FileText,
  Link,
  Image,
  Mic,
  MessageCircle,
  Clock,
  Zap,
  Calendar
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ONBOARDING, FRAGMENT_TYPES, RESURFACING_FREQUENCIES } from '@/lib/constants'
import { FragmentType, ResurfacingFrequency } from '@/lib/types'

interface OnboardingState {
  currentStep: number
  name: string
  preferredFragmentTypes: FragmentType[]
  resurfacingFrequency: ResurfacingFrequency
}

const fragmentTypeIcons = {
  text: FileText,
  link: Link,
  image: Image,
  voice: Mic,
  conversation: MessageCircle,
}

const frequencyIcons = {
  hourly: Zap,
  daily: Calendar,
  weekly: Clock,
}

export function OnboardingFlow() {
  const router = useRouter()
  const [state, setState] = useState<OnboardingState>({
    currentStep: 0,
    name: '',
    preferredFragmentTypes: ['text', 'link'],
    resurfacingFrequency: 'daily',
  })

  const totalSteps = ONBOARDING.steps.length
  const currentStepData = ONBOARDING.steps[state.currentStep]
  const progress = ((state.currentStep + 1) / totalSteps) * 100

  const handleNext = () => {
    if (state.currentStep < totalSteps - 1) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }))
    } else {
      // Complete onboarding
      completeOnboarding()
    }
  }

  const handleBack = () => {
    if (state.currentStep > 0) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }))
    }
  }

  const completeOnboarding = async () => {
    try {
      // Save preferences
      const preferences = {
        name: state.name || 'Demo User',
        preferredFragmentTypes: state.preferredFragmentTypes.join(','),
        resurfacingFrequency: state.resurfacingFrequency,
        onboardingCompleted: true,
      }

      // In a real app, this would save to the user profile
      localStorage.setItem('userPreferences', JSON.stringify(preferences))
      
      // Navigate to dashboard
      router.push('/dashboard')
    } catch (error) {
      console.error('Failed to complete onboarding:', error)
    }
  }

  const toggleFragmentType = (type: FragmentType) => {
    setState(prev => ({
      ...prev,
      preferredFragmentTypes: prev.preferredFragmentTypes.includes(type)
        ? prev.preferredFragmentTypes.filter(t => t !== type)
        : [...prev.preferredFragmentTypes, type]
    }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-white/60">
              Step {state.currentStep + 1} of {totalSteps}
            </span>
            <span className="text-sm text-white/60">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="glass p-8">
              {state.currentStep === 0 && (
                <WelcomeStep />
              )}
              
              {state.currentStep === 1 && (
                <FragmentTypesStep
                  selectedTypes={state.preferredFragmentTypes}
                  onToggleType={toggleFragmentType}
                />
              )}
              
              {state.currentStep === 2 && (
                <FrequencyStep
                  selectedFrequency={state.resurfacingFrequency}
                  onSelectFrequency={(frequency) => 
                    setState(prev => ({ ...prev, resurfacingFrequency: frequency }))
                  }
                />
              )}
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={state.currentStep === 0}
            className="border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={
              (state.currentStep === 1 && state.preferredFragmentTypes.length === 0)
            }
            className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
          >
            {state.currentStep === totalSteps - 1 ? (
              <>
                Complete Setup
                <Sparkles className="h-4 w-4 ml-2" />
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

function WelcomeStep() {
  return (
    <div className="text-center space-y-6">
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 glow">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <span className="text-3xl font-bold text-white">EchoVault</span>
      </div>

      <h1 className="text-3xl font-bold text-white">
        {ONBOARDING.steps[0].title}
      </h1>
      
      <p className="text-xl text-white/80 leading-relaxed">
        {ONBOARDING.steps[0].subtitle}
      </p>
      
      <p className="text-white/60 max-w-lg mx-auto">
        {ONBOARDING.steps[0].description}
      </p>

      {/* Visual preview */}
      <div className="relative mt-12 mb-8">
        <div className="flex items-center justify-center space-x-8">
          <div className="h-4 w-4 bg-purple-400 rounded-full animate-pulse-glow" />
          <div className="h-3 w-3 bg-cyan-400 rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <div className="h-5 w-5 bg-yellow-400 rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>
        
        <svg className="absolute inset-0 w-full h-8" aria-hidden="true">
          <path
            d="M20% 50% L50% 50% L80% 50%"
            stroke="rgba(139, 92, 246, 0.3)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="2,2"
            className="animate-pulse"
          />
        </svg>
      </div>
    </div>
  )
}

function FragmentTypesStep({ 
  selectedTypes, 
  onToggleType 
}: { 
  selectedTypes: FragmentType[]
  onToggleType: (type: FragmentType) => void
}) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">
          {ONBOARDING.steps[1].title}
        </h2>
        <p className="text-lg text-white/80">
          {ONBOARDING.steps[1].subtitle}
        </p>
        <p className="text-white/60">
          {ONBOARDING.steps[1].description}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Object.entries(FRAGMENT_TYPES).map(([type, config]) => {
          const Icon = fragmentTypeIcons[type as FragmentType]
          const isSelected = selectedTypes.includes(type as FragmentType)
          
          return (
            <motion.button
              key={type}
              onClick={() => onToggleType(type as FragmentType)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-400 bg-purple-500/20 glow'
                  : 'border-white/20 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Icon className={`h-5 w-5 ${isSelected ? 'text-purple-400' : 'text-white/60'}`} />
                <span className={`font-medium ${isSelected ? 'text-white' : 'text-white/80'}`}>
                  {config.label}
                </span>
              </div>
              <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-white/50'}`}>
                {config.description}
              </p>
            </motion.button>
          )
        })}
      </div>

      {selectedTypes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 justify-center pt-4"
        >
          {selectedTypes.map(type => (
            <Badge key={type} variant="secondary" className="bg-purple-500/20 text-purple-300">
              {FRAGMENT_TYPES[type].label}
            </Badge>
          ))}
        </motion.div>
      )}
    </div>
  )
}

function FrequencyStep({
  selectedFrequency,
  onSelectFrequency
}: {
  selectedFrequency: ResurfacingFrequency
  onSelectFrequency: (frequency: ResurfacingFrequency) => void
}) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">
          {ONBOARDING.steps[2].title}
        </h2>
        <p className="text-lg text-white/80">
          {ONBOARDING.steps[2].subtitle}
        </p>
        <p className="text-white/60">
          {ONBOARDING.steps[2].description}
        </p>
      </div>

      <div className="space-y-4">
        {RESURFACING_FREQUENCIES.map((frequency) => {
          const Icon = frequencyIcons[frequency.value]
          const isSelected = selectedFrequency === frequency.value
          
          return (
            <motion.button
              key={frequency.value}
              onClick={() => onSelectFrequency(frequency.value)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-purple-400 bg-purple-500/20 glow'
                  : 'border-white/20 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  isSelected ? 'bg-purple-500/30' : 'bg-white/10'
                }`}>
                  <Icon className={`h-5 w-5 ${isSelected ? 'text-purple-400' : 'text-white/60'}`} />
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${isSelected ? 'text-white' : 'text-white/80'}`}>
                    {frequency.label}
                  </div>
                  <div className={`text-sm ${isSelected ? 'text-white/70' : 'text-white/50'}`}>
                    {frequency.description}
                  </div>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      <div className="text-center pt-4">
        <p className="text-sm text-white/50">
          You can change this anytime in settings
        </p>
      </div>
    </div>
  )
}