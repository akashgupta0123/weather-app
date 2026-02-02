import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

/**
 * Get user preferences from Firestore
 */
export const getUserPreferences = async (userId) => {
  try {
    const docRef = doc(db, 'users', userId)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      return docSnap.data()
    } else {
      // Create default preferences if document doesn't exist
      const defaultPreferences = {
        temperatureUnit: 'metric',
        lastSearchedCity: 'London',
        savedLocations: []
      }
      await setDoc(docRef, defaultPreferences)
      return defaultPreferences
    }
  } catch (error) {
    console.error('Error getting user preferences:', error)
    throw error
  }
}

/**
 * Update user preferences in Firestore
 */
export const updateUserPreferences = async (userId, preferences) => {
  try {
    const docRef = doc(db, 'users', userId)
    await updateDoc(docRef, preferences)
  } catch (error) {
    // If document doesn't exist, create it
    if (error.code === 'not-found') {
      await setDoc(doc(db, 'users', userId), preferences)
    } else {
      console.error('Error updating user preferences:', error)
      throw error
    }
  }
}

/**
 * Add a location to saved locations
 */
export const addSavedLocation = async (userId, location) => {
  try {
    const prefs = await getUserPreferences(userId)
    const savedLocations = prefs.savedLocations || []
    
    // Check if location already exists
    const exists = savedLocations.some(loc => loc.name === location.name)
    if (exists) {
      return savedLocations
    }

    // Add new location
    const updatedLocations = [...savedLocations, location]
    await updateUserPreferences(userId, { savedLocations: updatedLocations })
    return updatedLocations
  } catch (error) {
    console.error('Error adding saved location:', error)
    throw error
  }
}

/**
 * Remove a location from saved locations
 */
export const removeSavedLocation = async (userId, locationName) => {
  try {
    const prefs = await getUserPreferences(userId)
    const savedLocations = prefs.savedLocations || []
    
    // Remove location
    const updatedLocations = savedLocations.filter(loc => loc.name !== locationName)
    await updateUserPreferences(userId, { savedLocations: updatedLocations })
    return updatedLocations
  } catch (error) {
    console.error('Error removing saved location:', error)
    throw error
  }
}