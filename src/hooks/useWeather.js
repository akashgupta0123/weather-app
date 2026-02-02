import { useState, useEffect, useCallback } from 'react'
import { getCurrentWeather, getForecast } from '../services/weatherService'

/**
 * Custom hook to fetch and manage weather data
 */
export const useWeather = (city, unit = 'metric') => {
  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  /**
   * Fetch weather data for a given city
   */
  const fetchWeather = useCallback(async (searchCity) => {
    if (!searchCity) return

    setLoading(true)
    setError(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(searchCity, unit),
        getForecast(searchCity, unit)
      ])

      setCurrentWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
      setCurrentWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }, [unit])

  useEffect(() => {
    if (city) {
      fetchWeather(city)
    }
  }, [city, fetchWeather])

  return {
    currentWeather,
    forecast,
    loading,
    error,
    refetch: fetchWeather
  }
}