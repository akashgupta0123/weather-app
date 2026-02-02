import React from 'react'
import Card from '../ui/Card'
import { getWeatherIconUrl } from '../../services/weatherService'
import { getTemperatureSymbol, getDayOfWeek, getDailyForecast } from '../../utils/helpers'

/**
 * WeeklyForecast Component
 * Displays 7-day weather forecast
 */
const WeeklyForecast = ({ forecast, unit }) => {
  if (!forecast || !forecast.list) return null

  const dailyData = getDailyForecast(forecast.list)
  const tempSymbol = getTemperatureSymbol(unit)

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        7-Day Forecast
      </h3>
      <div className="space-y-3">
        {dailyData.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            {/* Day */}
            <div className="flex-1">
              <p className="font-semibold text-gray-900 dark:text-white">
                {index === 0 ? 'Today' : getDayOfWeek(day.dt)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {day.weather.description}
              </p>
            </div>

            {/* Icon */}
            <div className="flex-shrink-0 mx-4">
              <img
                src={getWeatherIconUrl(day.weather.icon)}
                alt={day.weather.description}
                className="w-12 h-12"
              />
            </div>

            {/* Temperature Range */}
            <div className="flex items-center space-x-4 text-right">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">High</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {Math.round(day.maxTemp)}{tempSymbol}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Low</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {Math.round(day.minTemp)}{tempSymbol}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default WeeklyForecast