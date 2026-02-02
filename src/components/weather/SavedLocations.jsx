import React from 'react'
import { MapPin, X, Plus } from 'lucide-react'
import Card from '../ui/Card'

/**
 * SavedLocations Component
 * Display and manage saved locations
 */
const SavedLocations = ({ locations, onSelectLocation, onRemoveLocation, currentLocation }) => {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
          <MapPin className="w-5 h-5 mr-2" />
          Saved Locations
        </h3>
      </div>

      {locations.length === 0 ? (
        <div className="text-center py-8">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            No saved locations yet. Search for a city to add it to your list.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {locations.map((location, index) => (
            <div
              key={index}
              className={`relative p-4 rounded-lg border-2 transition-all cursor-pointer ${
                currentLocation === location.name
                  ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-400 bg-gray-50 dark:bg-gray-700'
              }`}
              onClick={() => onSelectLocation(location.name)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onRemoveLocation(location.name)
                }}
                className="absolute top-2 right-2 p-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                aria-label="Remove location"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {location.name}
                  </p>
                  {location.country && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {location.country}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

export default SavedLocations