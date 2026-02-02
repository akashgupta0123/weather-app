import React from 'react'
import { Cloud } from 'lucide-react'

/**
 * Loading Component
 * Full-screen loading indicator
 */
const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <Cloud className="w-16 h-16 text-primary-600 mx-auto mb-4 animate-bounce" />
        <p className="text-lg text-gray-600 dark:text-gray-400">{message}</p>
      </div>
    </div>
  )
}

export default Loading