import { format, fromUnixTime } from 'date-fns'

/**
 * Convert Unix timestamp to formatted date string
 */
export const formatDate = (timestamp, formatString = 'PPP') => {
  return format(fromUnixTime(timestamp), formatString)
}

/**
 * Convert Unix timestamp to time string
 */
export const formatTime = (timestamp, formatString = 'h:mm a') => {
  return format(fromUnixTime(timestamp), formatString)
}

/**
 * Get day of week from Unix timestamp
 */
export const getDayOfWeek = (timestamp) => {
  return format(fromUnixTime(timestamp), 'EEE')
}

/**
 * Convert temperature to desired unit
 */
export const convertTemperature = (temp, toUnit) => {
  if (toUnit === 'imperial') {
    return (temp * 9/5) + 32
  }
  return temp
}

/**
 * Get temperature unit symbol
 */
export const getTemperatureSymbol = (unit) => {
  return unit === 'metric' ? '°C' : '°F'
}

/**
 * Capitalize first letter of each word
 */
export const capitalizeWords = (str) => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase())
}

/**
 * Group forecast data by day
 */
export const groupForecastByDay = (forecastList) => {
  const grouped = {}
  
  forecastList.forEach((item) => {
    const date = format(fromUnixTime(item.dt), 'yyyy-MM-dd')
    if (!grouped[date]) {
      grouped[date] = []
    }
    grouped[date].push(item)
  })

  return grouped
}

/**
 * Get daily forecast summary (one entry per day with max/min temps)
 */
export const getDailyForecast = (forecastList) => {
  const grouped = groupForecastByDay(forecastList)
  
  return Object.entries(grouped).slice(0, 7).map(([date, items]) => {
    const temps = items.map(item => item.main.temp)
    const maxTemp = Math.max(...temps)
    const minTemp = Math.min(...temps)
    
    // Use midday forecast for weather description and icon
    const middayForecast = items.find(item => {
      const hour = new Date(item.dt * 1000).getHours()
      return hour >= 12 && hour <= 15
    }) || items[0]

    return {
      date: date,
      dt: items[0].dt,
      maxTemp,
      minTemp,
      weather: middayForecast.weather[0],
      humidity: middayForecast.main.humidity,
      windSpeed: middayForecast.wind.speed
    }
  })
}

/**
 * Get hourly forecast for next 24 hours
 */
export const getHourlyForecast = (forecastList, count = 8) => {
  return forecastList.slice(0, count)
}