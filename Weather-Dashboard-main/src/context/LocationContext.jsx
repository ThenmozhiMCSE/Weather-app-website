import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { reverseGeocode } from '../api/weatherService'

// Create context
const LocationContext = createContext()

// Define provider component
export const LocationProvider = ({ children }) => {
  // Current location state
  const [currentLocation, setCurrentLocation] = useState(null)
  
  // Location error state
  const [locationError, setLocationError] = useState(null)
  
  // Favorite locations state with localStorage persistence
  const [favoriteLocations, setFavoriteLocations] = useState(() => {
    const savedLocations = localStorage.getItem('favoriteLocations')
    return savedLocations ? JSON.parse(savedLocations) : []
  })
  
  // Search history with localStorage persistence
  const [searchHistory, setSearchHistory] = useState(() => {
    const savedHistory = localStorage.getItem('searchHistory')
    return savedHistory ? JSON.parse(savedHistory) : []
  })
  
  // Save favorite locations to localStorage
  useEffect(() => {
    localStorage.setItem('favoriteLocations', JSON.stringify(favoriteLocations))
  }, [favoriteLocations])
  
  // Save search history to localStorage
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory))
  }, [searchHistory])
  
  // Detect user's current location
  const detectUserLocation = useCallback(() => {
    if (navigator.geolocation) {
      setLocationError(null)
      
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords
            
            // Reverse geocode to get city name
            const geocodeData = await reverseGeocode(latitude, longitude)
            
            if (geocodeData && geocodeData.length > 0) {
              const locationData = {
                name: geocodeData[0].name,
                country: geocodeData[0].country,
                lat: latitude,
                lon: longitude,
                isCurrentLocation: true
              }
              
              setCurrentLocation(locationData)
            }
          } catch (error) {
            console.error('Error getting location name:', error)
            setLocationError('Failed to get location name')
          }
        },
        (error) => {
          console.error('Geolocation error:', error)
          setLocationError(
            error.code === 1
              ? 'Location access denied. Please enable location services.'
              : 'Could not get your location. Please try again.'
          )
        }
      )
    } else {
      setLocationError('Geolocation is not supported by your browser')
    }
  }, [])
  
  // Set a new current location
  const setLocation = (location) => {
    setCurrentLocation({
      ...location,
      isCurrentLocation: false
    })
    
    // Add to search history if not already there
    setSearchHistory(prevHistory => {
      // Check if location already exists in history
      const exists = prevHistory.some(item => 
        item.lat === location.lat && item.lon === location.lon
      )
      
      if (!exists) {
        // Add to beginning of array and limit to 10 items
        return [location, ...prevHistory].slice(0, 10)
      }
      
      return prevHistory
    })
  }
  
  // Add a location to favorites
  const addToFavorites = (location) => {
    setFavoriteLocations(prevFavorites => {
      // Check if location already exists in favorites
      const exists = prevFavorites.some(item => 
        item.lat === location.lat && item.lon === location.lon
      )
      
      if (!exists) {
        return [...prevFavorites, location]
      }
      
      return prevFavorites
    })
  }
  
  // Remove a location from favorites
  const removeFromFavorites = (location) => {
    setFavoriteLocations(prevFavorites =>
      prevFavorites.filter(item => 
        !(item.lat === location.lat && item.lon === location.lon)
      )
    )
  }
  
  // Check if a location is in favorites
  const isLocationFavorite = (location) => {
    return favoriteLocations.some(item => 
      item.lat === location.lat && item.lon === location.lon
    )
  }
  
  // Clear search history
  const clearSearchHistory = () => {
    setSearchHistory([])
  }
  
  // Context value
  const value = {
    currentLocation,
    locationError,
    favoriteLocations,
    searchHistory,
    detectUserLocation,
    setLocation,
    addToFavorites,
    removeFromFavorites,
    isLocationFavorite,
    clearSearchHistory
  }
  
  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  )
}

// Custom hook for using the location context
export const useLocation = () => {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}