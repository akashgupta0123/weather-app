import React from 'react'
import { Link } from 'react-router-dom'
import { CloudOff, Home } from 'lucide-react'

/**
 * NotFound Page
 * 404 error page
 */
const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="text-center">
        
        <CloudOff className="w-24 h-24 text-gray-400 dark:text-gray-600 mx-auto mb-6 animate-bounce" />

        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-lg transition"
        >
          <Home className="w-5 h-5" />
          Go Back Home
        </Link>

      </div>
    </div>
  )
}

export default NotFound
