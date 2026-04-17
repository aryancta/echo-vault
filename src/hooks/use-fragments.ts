"use client"

import { useState, useEffect, useCallback } from 'react'
import { Fragment } from '@prisma/client'
import { CreateFragmentRequest, UpdateFragmentRequest, UseFragmentsResult } from '@/lib/types'

export function useFragments(): UseFragmentsResult {
  const [fragments, setFragments] = useState<Fragment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchFragments = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/fragments')
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch fragments')
      }
      
      setFragments(data.items || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }, [])

  const createFragment = useCallback(async (data: CreateFragmentRequest): Promise<Fragment> => {
    try {
      const response = await fetch('/api/fragments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to create fragment')
      }
      
      const newFragment = result.item
      setFragments(prev => [newFragment, ...prev])
      return newFragment
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create fragment')
    }
  }, [])

  const updateFragment = useCallback(async (id: string, data: UpdateFragmentRequest): Promise<Fragment> => {
    try {
      const response = await fetch(`/api/fragments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to update fragment')
      }
      
      const updatedFragment = result.item
      setFragments(prev => prev.map(f => f.id === id ? updatedFragment : f))
      return updatedFragment
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update fragment')
    }
  }, [])

  const deleteFragment = useCallback(async (id: string): Promise<void> => {
    try {
      const response = await fetch(`/api/fragments/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Failed to delete fragment')
      }
      
      setFragments(prev => prev.filter(f => f.id !== id))
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete fragment')
    }
  }, [])

  useEffect(() => {
    fetchFragments()
  }, [fetchFragments])

  return {
    fragments,
    loading,
    error,
    refetch: fetchFragments,
    createFragment,
    updateFragment,
    deleteFragment,
  }
}