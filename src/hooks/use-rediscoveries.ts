"use client"

import { useState, useEffect, useCallback } from 'react'
import { RediscoveryCardWithFragment, RediscoveryAction, UseRediscoveriesResult } from '@/lib/types'

export function useRediscoveries(): UseRediscoveriesResult {
  const [cards, setCards] = useState<RediscoveryCardWithFragment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRediscoveries = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/rediscoveries')
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch rediscovery cards')
      }
      
      setCards(data.items || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }, [])

  const performAction = useCallback(async (
    cardId: string, 
    action: RediscoveryAction, 
    note?: string
  ): Promise<void> => {
    try {
      const response = await fetch(`/api/rediscoveries/${cardId}/action`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action, note }),
      })
      
      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Failed to perform action')
      }
      
      // Update the local state to reflect the action
      setCards(prev => prev.map(card => 
        card.id === cardId 
          ? { ...card, status: action === 'open' ? 'opened' : action === 'snooze' ? 'snoozed' : action === 'dismiss' ? 'dismissed' : 'saved_today' }
          : card
      ))
      
      // For certain actions, remove the card from the feed
      if (action === 'dismiss' || action === 'save_today') {
        setTimeout(() => {
          setCards(prev => prev.filter(card => card.id !== cardId))
        }, 300) // Small delay for animation
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to perform action')
    }
  }, [])

  useEffect(() => {
    fetchRediscoveries()
  }, [fetchRediscoveries])

  return {
    cards,
    loading,
    error,
    refetch: fetchRediscoveries,
    performAction,
  }
}