import React from 'react'
import { Droplets, Wind, Eye, Gauge } from 'lucide-react'
import Card from '../ui/Card'
import { getWeatherIconUrl } from '../../services/weatherService'
import { getTemperatureSymbol, capitalizeWords, formatTime } from '../../utils/helpers'

/**
 * CurrentWeather Component
 * Displays current weather conditions
 */
const CurrentWeather = ({ weather, unit }) => {
  if (!weather) return null

  const tempSymbol = getTemperatureSymbol(unit)

  return (
    <Card className="animate-fade-in">
      <div className="flex flex-col md:flex-row items-center justify-between">
        {/* Left: Location and Temperature */}
        <div className="flex-1 text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {formatTime(weather.dt)}
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-4">
            <img
              src={getWeatherIconUrl(weather.weather[0].icon)}
              alt={weather.weather[0].description}
              className="w-24 h-24"
            />
            <div>
              <p className="text-6xl font-bold text-gray-900 dark:text-white">
                {Math.round(weather.main.temp)}{tempSymbol}
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400 capitalize">
                {capitalizeWords(weather.weather[0].description)}
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Feels like {Math.round(weather.main.feels_like)}{tempSymbol}
          </p>
        </div>

        {/* Right: Weather Details */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Droplets className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Humidity</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {weather.main.humidity}%
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Wind className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {Math.round(weather.wind.speed)} {unit === 'metric' ? 'm/s' : 'mph'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Visibility</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {(weather.visibility / 1000).toFixed(1)} km
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Gauge className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pressure</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {weather.main.pressure} hPa
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default CurrentWeather