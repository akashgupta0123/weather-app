import { useState, useEffect } from 'react'
import { getUserPreferences, updateUserPreferences } from '../services/firestoreService'
import { useAuth } from './useAuth'

/**
 * Custom hook to manage user preferences in Firestore
 */
export const useUserPreferences = () => {
  const { currentUser } = useAuth()
  const [preferences, setPreferences] = useState({
    temperatureUnit: 'metric',
    lastSearchedCity: 'London',
    savedLocations: []
  })
  const [loading, setLoading] = useState(true)

  /**
   * Load user preferences from Firestore
   */
  useEffect(() => {
    const loadPreferences = async () => {
      if (currentUser) {
        try {
          const userPrefs = await getUserPreferences(currentUser.uid)
          if (userPrefs) {
            setPreferences(userPrefs)
          }
        } catch (error) {
          console.error('Error loading preferences:', error)
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    loadPreferences()
  }, [currentUser])

  /**
   * Update user preferences in Firestore and local state
   */
  const updatePreferences = async (newPreferences) => {
    if (!currentUser) return

    try {
      await updateUserPreferences(currentUser.uid, newPreferences)
      setPreferences((prev) => ({ ...prev, ...newPreferences }))
    } catch (error) {
      console.error('Error updating preferences:', error)
      throw error
    }
  }

  return {
    preferences,
    updatePreferences,
    loading
  }
}