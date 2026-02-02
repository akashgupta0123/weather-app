const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

/**
 * Get current weather data for a city
 */
export const getCurrentWeather = async (city, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&units=${units}&appid=${API_KEY}`
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found')
      }
      throw new Error('Failed to fetch weather data')
    }

    const data = await response.json()
    return data
  } catch (error) {
    throw error
  }
}

/**
 * Get current weather by coordinates (latitude, longitude)
 */
export const getCurrentWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch weather data')
    }

    const data = await response.json()
    return data
  } catch (error) {
    throw error
  }
}

/**
 * Get 5-day forecast data for a city (3-hour intervals)
 */
export const getForecast = async (city, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&units=${units}&appid=${API_KEY}`
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found')
      }
      throw new Error('Failed to fetch forecast data')
    }

    const data = await response.json()
    return data
  } catch (error) {
    throw error
  }
}

/**
 * Get forecast by coordinates
 */
export const getForecastByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data')
    }

    const data = await response.json()
    return data
  } catch (error) {
    throw error
  }
}

/**
 * Get weather icon URL from OpenWeatherMap
 */
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}