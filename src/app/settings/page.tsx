"use client"

import { useState, useEffect } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { motion } from 'framer-motion'
import { 
  Settings as SettingsIcon,
  Moon,
  Sun,
  Monitor,
  Clock,
  Zap,
  Calendar,
  FileText,
  Link,
  Image,
  Mic,
  MessageCircle,
  RefreshCw,
  Database,
  Save
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { RESURFACING_FREQUENCIES, FRAGMENT_TYPES } from '@/lib/constants'
import { ResurfacingFrequency, FragmentType, ThemePreference } from '@/lib/types'

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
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

interface UserSettings {
  theme: ThemePreference
  resurfacingFrequency: ResurfacingFrequency
  preferredFragmentTypes: FragmentType[]
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'dark',
    resurfacingFrequency: 'daily',
    preferredFragmentTypes: ['text', 'link'],
  })
  const [loading, setLoading] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    // Load settings from localStorage or API
    const savedSettings = localStorage.getItem('userPreferences')
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        setSettings({
          theme: theme as ThemePreference || 'dark',
          resurfacingFrequency: parsed.resurfacingFrequency || 'daily',
          preferredFragmentTypes: parsed.preferredFragmentTypes ? 
            parsed.preferredFragmentTypes.split(',') : ['text', 'link'],
        })
      } catch (error) {
        console.error('Failed to parse saved settings:', error)
      }
    }
  }, [theme])

  const handleThemeChange = (newTheme: ThemePreference) => {
    setSettings(prev => ({ ...prev, theme: newTheme }))
    setTheme(newTheme)
    setHasChanges(true)
  }

  const handleFrequencyChange = (frequency: ResurfacingFrequency) => {
    setSettings(prev => ({ ...prev, resurfacingFrequency: frequency }))
    setHasChanges(true)
  }

  const handleFragmentTypeToggle = (type: FragmentType) => {
    setSettings(prev => ({
      ...prev,
      preferredFragmentTypes: prev.preferredFragmentTypes.includes(type)
        ? prev.preferredFragmentTypes.filter(t => t !== type)
        : [...prev.preferredFragmentTypes, type]
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      // Save to localStorage (in a real app, this would be an API call)
      const settingsToSave = {
        ...settings,
        preferredFragmentTypes: settings.preferredFragmentTypes.join(','),
      }
      localStorage.setItem('userPreferences', JSON.stringify(settingsToSave))
      setHasChanges(false)
    } catch (error) {
      console.error('Failed to save settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    localStorage.removeItem('userPreferences')
    setSettings({
      theme: 'dark',
      resurfacingFrequency: 'daily',
      preferredFragmentTypes: ['text', 'link'],
    })
    setTheme('dark')
    setHasChanges(true)
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center">
                <SettingsIcon className="h-5 w-5 text-purple-400" />
              </div>
              <h1 className="text-2xl font-bold text-white">
                Settings
              </h1>
            </div>
            <p className="text-white/60">
              Customize your EchoVault experience
            </p>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-2xl mx-auto p-6 space-y-8">
            
            {/* Appearance */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="glass p-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-2">
                      Appearance
                    </h2>
                    <p className="text-sm text-white/60">
                      Choose how EchoVault looks and feels
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-white">Theme</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {Object.entries(themeIcons).map(([themeOption, Icon]) => (
                        <button
                          key={themeOption}
                          onClick={() => handleThemeChange(themeOption as ThemePreference)}
                          className={`p-4 rounded-lg border text-center transition-all ${
                            settings.theme === themeOption
                              ? 'border-purple-400 bg-purple-500/20'
                              : 'border-white/20 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <Icon className="h-6 w-6 mx-auto mb-2 text-white/80" />
                          <span className="text-sm text-white/80 capitalize">
                            {themeOption}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.section>

            {/* Rediscovery Preferences */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass p-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-2">
                      Rediscovery
                    </h2>
                    <p className="text-sm text-white/60">
                      Control when and how content resurfaces
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-white">Resurfacing Frequency</Label>
                    <div className="space-y-3">
                      {RESURFACING_FREQUENCIES.map((frequency) => {
                        const Icon = frequencyIcons[frequency.value]
                        const isSelected = settings.resurfacingFrequency === frequency.value
                        
                        return (
                          <button
                            key={frequency.value}
                            onClick={() => handleFrequencyChange(frequency.value)}
                            className={`w-full p-4 rounded-lg border text-left transition-all ${
                              isSelected
                                ? 'border-purple-400 bg-purple-500/20'
                                : 'border-white/20 bg-white/5 hover:bg-white/10'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <Icon className={`h-5 w-5 ${isSelected ? 'text-purple-400' : 'text-white/60'}`} />
                              <div className="flex-1">
                                <div className={`font-medium ${isSelected ? 'text-white' : 'text-white/80'}`}>
                                  {frequency.label}
                                </div>
                                <div className={`text-sm ${isSelected ? 'text-white/70' : 'text-white/50'}`}>
                                  {frequency.description}
                                </div>
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.section>

            {/* Fragment Types */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass p-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-2">
                      Preferred Content Types
                    </h2>
                    <p className="text-sm text-white/60">
                      Choose which types of content you save most often
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(FRAGMENT_TYPES).map(([type, config]) => {
                      const Icon = fragmentTypeIcons[type as FragmentType]
                      const isSelected = settings.preferredFragmentTypes.includes(type as FragmentType)
                      
                      return (
                        <button
                          key={type}
                          onClick={() => handleFragmentTypeToggle(type as FragmentType)}
                          className={`p-4 rounded-lg border text-left transition-all ${
                            isSelected
                              ? 'border-purple-400 bg-purple-500/20'
                              : 'border-white/20 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Icon className={`h-5 w-5 ${isSelected ? 'text-purple-400' : 'text-white/60'}`} />
                            <span className={`font-medium text-sm ${isSelected ? 'text-white' : 'text-white/80'}`}>
                              {config.label}
                            </span>
                          </div>
                          <p className={`text-xs ${isSelected ? 'text-white/70' : 'text-white/50'}`}>
                            {config.description}
                          </p>
                        </button>
                      )
                    })}
                  </div>

                  {settings.preferredFragmentTypes.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {settings.preferredFragmentTypes.map(type => (
                        <Badge key={type} variant="secondary" className="bg-purple-500/20 text-purple-300">
                          {FRAGMENT_TYPES[type].label}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </motion.section>

            {/* Data Management */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass p-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-2">
                      Data Management
                    </h2>
                    <p className="text-sm text-white/60">
                      Manage your constellation data
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      variant="outline"
                      onClick={handleReset}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/20"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Reset to Defaults
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      <Database className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.section>

            {/* Save Button */}
            {hasChanges && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky bottom-6 bg-cosmic-void/80 backdrop-blur-sm rounded-lg p-4 border border-white/10"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-white/70">
                    You have unsaved changes
                  </p>
                  <Button
                    onClick={handleSave}
                    disabled={loading}
                    className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500"
                  >
                    {loading ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 mr-2" />
                    )}
                    Save Changes
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}