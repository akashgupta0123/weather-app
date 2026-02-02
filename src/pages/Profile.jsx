import React, { useState } from 'react'
import { User, Mail, Thermometer, MapPin, Save, CheckCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useAuth } from '../hooks/useAuth'
import { useUserPreferences } from '../hooks/useUserPreferences'

/**
 * Profile Page
 * User profile and settings management
 */
const Profile = () => {
  const { currentUser } = useAuth()
  const { preferences, updatePreferences } = useUserPreferences()
  const [selectedUnit, setSelectedUnit] = useState(preferences.temperatureUnit)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSavePreferences = async () => {
    try {
      setSaving(true)
      await updatePreferences({ temperatureUnit: selectedUnit })
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error('Failed to save preferences:', error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="flex-1 container-custom py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 animate-fade-in">
            Profile & Settings
          </h1>

          <div className="space-y-6">
            {/* User Information */}
            <Card className="animate-slide-up">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Account Information
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <User className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {currentUser?.displayName || 'Not set'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {currentUser?.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Last Searched City</p>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {preferences.lastSearchedCity}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Weather Preferences */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <Thermometer className="w-5 h-5 mr-2" />
                Weather Preferences
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Temperature Unit
                  </label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setSelectedUnit('metric')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                        selectedUnit === 'metric'
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      <p className="font-semibold text-gray-900 dark:text-white">Celsius</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">°C</p>
                    </button>
                    <button
                      onClick={() => setSelectedUnit('imperial')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                        selectedUnit === 'imperial'
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      <p className="font-semibold text-gray-900 dark:text-white">Fahrenheit</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">°F</p>
                    </button>
                  </div>
                </div>

                {saveSuccess && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center animate-slide-down">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" />
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Preferences saved successfully!
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleSavePreferences}
                  loading={saving}
                  disabled={selectedUnit === preferences.temperatureUnit || saving}
                  className="w-full"
                >
                  <Save className="w-4 h-4 mr-2 inline" />
                  Save Preferences
                </Button>
              </div>
            </Card>

            {/* Account Stats */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Account Statistics
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
                    {currentUser?.metadata?.creationTime 
                      ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last Sign In</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
                    {currentUser?.metadata?.lastSignInTime 
                      ? new Date(currentUser.metadata.lastSignInTime).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Profile