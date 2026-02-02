import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Card from '../ui/Card'
import { getTemperatureSymbol, formatTime, getHourlyForecast } from '../../utils/helpers'

/**
 * TemperatureChart Component
 * Displays temperature trend chart
 */
const TemperatureChart = ({ forecast, unit }) => {
  if (!forecast || !forecast.list) return null

  const hourlyData = getHourlyForecast(forecast.list, 12)
  const tempSymbol = getTemperatureSymbol(unit)

  const chartData = hourlyData.map(item => ({
    time: formatTime(item.dt, 'h a'),
    temp: Math.round(item.main.temp)
  }))

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Temperature Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
          <XAxis 
            dataKey="time" 
            className="text-xs"
            stroke="currentColor"
          />
          <YAxis 
            className="text-xs"
            stroke="currentColor"
            label={{ value: tempSymbol, angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'var(--tw-color-gray-800)',
              border: 'none',
              borderRadius: '0.5rem',
              color: 'white'
            }}
            formatter={(value) => [`${value}${tempSymbol}`, 'Temperature']}
          />
          <Line 
            type="monotone" 
            dataKey="temp" 
            stroke="#3b82f6" 
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

export default TemperatureChart