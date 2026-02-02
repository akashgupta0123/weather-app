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

import {
  addSavedLocation,
  removeSavedLocation
} from '../services/firestoreService'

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

  const weatherType =
    currentWeather?.weather?.[0]?.main?.toLowerCase() || 'clear'

  // ✅ Helper: build 7-day forecast from FREE OpenWeather API
  const getDailyForecast = (list) => {
    if (!list) return []

    const days = {}
    list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString()
      if (!days[date]) {
        days[date] = item
      }
    })

    return Object.values(days).slice(0, 7)
  }

  useEffect(() => {
    if (preferences.savedLocations) {
      setSavedLocations(preferences.savedLocations)
    }
  }, [preferences.savedLocations])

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

      await updatePreferences({ lastSearchedCity: weatherData.name })
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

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

      await updatePreferences({ lastSearchedCity: weatherData.name })
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!prefsLoading && !geoLoading) {
      if (geoLocation && !geoError) {
        fetchWeatherByCoords(
          geoLocation.latitude,
          geoLocation.longitude
        )
      } else if (preferences.lastSearchedCity) {
        fetchWeatherByCity(preferences.lastSearchedCity)
      }
    }
  }, [prefsLoading, geoLoading])

  const handleSearch = (city) => fetchWeatherByCity(city)

  const handleSaveLocation = async () => {
    if (!currentWeather) return

    const location = {
      name: currentWeather.name,
      country: currentWeather.sys.country,
      coords: {
        lat: currentWeather.coord.lat,
        lon: currentWeather.coord.lon
      }
    }

    const updated = await addSavedLocation(currentUser.uid, location)
    setSavedLocations(updated)
  }

  const handleRemoveLocation = async (name) => {
    const updated = await removeSavedLocation(currentUser.uid, name)
    setSavedLocations(updated)
  }

  if (prefsLoading || geoLoading) {
    return <Loading message="Loading your preferences..." />
  }

  const isLocationSaved = savedLocations.some(
    (loc) => loc.name === currentCity
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* ===== MOBILE SEARCH BAR ===== */}
      <div className="mobile-search">
        <SearchBar onSearch={handleSearch} loading={loading} />
      </div>

      {/* ===== MOBILE HERO ===== */}
      {currentWeather && (
        <section className={`weather-hero ${weatherType}`}>
          <div className="weather-bg" />
          <div className="weather-visual" />

          <div className="weather-hero-content">
            <p className="location">
              <MapPin size={16} />
              {currentWeather.name}
            </p>

            <h1 className="temperature">
              {Math.round(currentWeather.main.temp)}°
            </h1>

            <p className="condition">
              {currentWeather.weather[0].description}
            </p>
          </div>
        </section>
      )}

      {/* ===== MOBILE 7-DAY FORECAST (AFTER SCROLL) ===== */}
      {forecast?.list?.length > 0 && (
        <section className="mobile-week-scroll">
          <h3>7-Day Forecast</h3>

          <div className="mobile-week-scroll-track">
            {getDailyForecast(forecast.list).map((day, index) => (
              <div key={index} className="day-card">
                <p className="day">
                  {new Date(day.dt * 1000).toLocaleDateString('en-US', {
                    weekday: 'short',
                  })}
                </p>

                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt={day.weather[0].description}
                />

                <p className="temp">
                  {Math.round(day.main.temp_max)}°
                  <span>{Math.round(day.main.temp_min)}°</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== DESKTOP CONTENT ===== */}
      <main className="flex-1 container-custom py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {loading && (
          <div className="text-center py-10">
            <div className="animate-spin h-10 w-10 mx-auto border-b-2 border-primary-600 rounded-full" />
          </div>
        )}

        {!loading && currentWeather && forecast && (
          <div className="space-y-6 desktop-only">
            <div className="relative">
              <CurrentWeather
                weather={currentWeather}
                unit={preferences.temperatureUnit}
              />
              <Button
                onClick={handleSaveLocation}
                disabled={isLocationSaved}
                className="absolute top-4 right-4"
              >
                <Bookmark size={16} />
                {isLocationSaved ? 'Saved' : 'Save'}
              </Button>
            </div>

            {savedLocations.length > 0 && (
              <SavedLocations
                locations={savedLocations}
                onSelectLocation={handleSearch}
                onRemoveLocation={handleRemoveLocation}
                currentLocation={currentCity}
              />
            )}

            <TemperatureChart
              forecast={forecast}
              unit={preferences.temperatureUnit}
            />

            <HourlyForecast
              forecast={forecast}
              unit={preferences.temperatureUnit}
            />

            <WeeklyForecast
              forecast={forecast}
              unit={preferences.temperatureUnit}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard
