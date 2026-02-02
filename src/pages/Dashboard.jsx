import React, { useState, useEffect } from 'react'
import { AlertCircle, MapPin, Bookmark } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SearchBar from '../components/weather/SearchBar'
import CurrentWeather from '../components/weather/CurrentWeather'
import HourlyForecast from '../components/weather/HourlyForecast'
import WeeklyForecast from '../components/weather/WeeklyForecast'
import TemperatureChart from '../components/weather/TemperatureChart'
import SavedLocations from '../components/weather/SavedLocations'
import Loading from '../components/ui/Loading'
import Button from '../components/ui/Button'
import { useUserPreferences } from '../hooks/useUserPreferences'
import { useGeolocation } from '../hooks/useGeolocation'
import { useAuth } from '../hooks/useAuth'
import { 
  getCurrentWeather, 
  getForecast, 
  getCurrentWeatherByCoords, 
  getForecastByCoords 
} from '../services/weatherService'
import { addSavedLocation, removeSavedLocation } from '../services/firestoreService'

/**
 * Dashboard Page
 * Main weather dashboard with geolocation and saved locations
 */
const Dashboard = () => {
  const { currentUser } = useAuth()
  const { preferences, updatePreferences, loading: prefsLoading } = useUserPreferences()
  const { location: geoLocation, error: geoError, loading: geoLoading } = useGeolocation()
  
  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentCity, setCurrentCity] = useState('')
  const [savedLocations, setSavedLocations] = useState([])

  // Load saved locations from preferences
  useEffect(() => {
    if (preferences.savedLocations) {
      setSavedLocations(preferences.savedLocations)
    }
  }, [preferences.savedLocations])

  // Fetch weather by coordinates (user's location)
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true)
    setError(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeatherByCoords(lat, lon, preferences.temperatureUnit),
        getForecastByCoords(lat, lon, preferences.temperatureUnit)
      ])

      setCurrentWeather(weatherData)
      setForecast(forecastData)
      setCurrentCity(weatherData.name)
      
      // Update last searched city
      await updatePreferences({ lastSearchedCity: weatherData.name })
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  // Fetch weather by city name
  const fetchWeatherByCity = async (city) => {
    setLoading(true)
    setError(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city, preferences.temperatureUnit),
        getForecast(city, preferences.temperatureUnit)
      ])

      setCurrentWeather(weatherData)
      setForecast(forecastData)
      setCurrentCity(weatherData.name)
      
      // Update last searched city
      await updatePreferences({ lastSearchedCity: weatherData.name })
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  // Load weather on initial mount
  useEffect(() => {
    if (!prefsLoading && !geoLoading) {
      if (geoLocation && !geoError) {
        // Use geolocation if available
        fetchWeatherByCoords(geoLocation.latitude, geoLocation.longitude)
      } else if (preferences.lastSearchedCity) {
        // Fallback to last searched city
        fetchWeatherByCity(preferences.lastSearchedCity)
      }
    }
  }, [prefsLoading, geoLoading, geoLocation, geoError])

  // Handle search
  const handleSearch = (city) => {
    fetchWeatherByCity(city)
  }

  // Add current location to saved locations
  const handleSaveLocation = async () => {
    if (!currentWeather) return

    try {
      const location = {
        name: currentWeather.name,
        country: currentWeather.sys.country,
        coords: {
          lat: currentWeather.coord.lat,
          lon: currentWeather.coord.lon
        }
      }

      const updatedLocations = await addSavedLocation(currentUser.uid, location)
      setSavedLocations(updatedLocations)
    } catch (error) {
      console.error('Failed to save location:', error)
    }
  }

  // Remove location from saved locations
  const handleRemoveLocation = async (locationName) => {
    try {
      const updatedLocations = await removeSavedLocation(currentUser.uid, locationName)
      setSavedLocations(updatedLocations)
    } catch (error) {
      console.error('Failed to remove location:', error)
    }
  }

  // Select a saved location
  const handleSelectLocation = (city) => {
    fetchWeatherByCity(city)
  }

  if (prefsLoading || geoLoading) {
    return <Loading message="Loading your preferences..." />
  }

  const isLocationSaved = savedLocations.some(loc => loc.name === currentCity)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="flex-1 container-custom py-8">
        {/* Geolocation Status */}
        {geoError && (
          <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start animate-slide-down">
            <MapPin className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-800 dark:text-yellow-400">
                Location access denied
              </p>
              <p className="text-sm text-yellow-600 dark:text-yellow-500 mt-1">
                Enable location access for automatic weather updates, or search for a city manually.
              </p>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-8 animate-fade-in">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start animate-slide-down">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800 dark:text-red-400">
                {error}
              </p>
              <p className="text-sm text-red-600 dark:text-red-500 mt-1">
                Please try searching for a different city.
              </p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading weather data...</p>
          </div>
        )}

        {/* Weather Content */}
        {!loading && currentWeather && forecast && (
          <div className="space-y-6">
            {/* Current Weather with Save Button */}
            <div className="relative">
              <CurrentWeather 
                weather={currentWeather} 
                unit={preferences.temperatureUnit} 
              />
              <Button
                onClick={handleSaveLocation}
                disabled={isLocationSaved}
                className="absolute top-4 right-4"
                variant={isLocationSaved ? "secondary" : "primary"}
              >
                <Bookmark className="w-4 h-4 mr-2" fill={isLocationSaved ? "currentColor" : "none"} />
                {isLocationSaved ? 'Saved' : 'Save Location'}
              </Button>
            </div>

            {/* Saved Locations */}
            {savedLocations.length > 0 && (
              <SavedLocations
                locations={savedLocations}
                onSelectLocation={handleSelectLocation}
                onRemoveLocation={handleRemoveLocation}
                currentLocation={currentCity}
              />
            )}

            {/* Temperature Chart */}
            <TemperatureChart 
              forecast={forecast} 
              unit={preferences.temperatureUnit} 
            />

            {/* Hourly Forecast */}
            <HourlyForecast 
              forecast={forecast} 
              unit={preferences.temperatureUnit} 
            />

            {/* Weekly Forecast */}
            <WeeklyForecast 
              forecast={forecast} 
              unit={preferences.temperatureUnit} 
            />
          </div>
        )}

        {/* Initial State */}
        {!loading && !currentWeather && !error && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Search for a city to see weather information
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard