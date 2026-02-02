import React from 'react'
import Card from '../ui/Card'
import { getWeatherIconUrl } from '../../services/weatherService'
import { getTemperatureSymbol, formatTime, getHourlyForecast } from '../../utils/helpers'

/**
 * HourlyForecast Component
 * Displays hourly weather forecast
 */
const HourlyForecast = ({ forecast, unit }) => {
  if (!forecast || !forecast.list) return null

  const hourlyData = getHourlyForecast(forecast.list, 8)
  const tempSymbol = getTemperatureSymbol(unit)

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Hourly Forecast
      </h3>
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-2">
          {hourlyData.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg min-w-[100px] hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                {formatTime(item.dt, 'h a')}
              </p>
              <img
                src={getWeatherIconUrl(item.weather[0].icon)}
                alt={item.weather[0].description}
                className="w-12 h-12 mx-auto"
              />
              <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
                {Math.round(item.main.temp)}{tempSymbol}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 capitalize">
                {item.weather[0].main}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default HourlyForecast