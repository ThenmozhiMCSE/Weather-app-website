import { createContext, useContext, useState, useEffect } from 'react'

// Create context
const SettingsContext = createContext()

// Define provider component
export const SettingsProvider = ({ children }) => {
  // Initialize state with values from localStorage if available
  const [temperatureUnit, setTemperatureUnit] = useState(() => {
    const savedUnit = localStorage.getItem('temperatureUnit')
    return savedUnit || 'celsius' // Default to celsius
  })
  
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme || 'light' // Default to light theme
  })
  
  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('temperatureUnit', temperatureUnit)
  }, [temperatureUnit])
  
  useEffect(() => {
    localStorage.setItem('theme', theme)
    // Apply theme to body
    if (theme === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [theme])
  
  // Toggle temperature unit between celsius and fahrenheit
  const toggleTemperatureUnit = () => {
    setTemperatureUnit(prevUnit => 
      prevUnit === 'celsius' ? 'fahrenheit' : 'celsius'
    )
  }
  
  // Toggle theme between light and dark
  const toggleTheme = () => {
    setTheme(prevTheme => 
      prevTheme === 'light' ? 'dark' : 'light'
    )
  }
  
  // Convert temperature between units
  const convertTemperature = (temp, targetUnit) => {
    const unit = targetUnit || temperatureUnit
    
    if (unit === 'celsius') {
      return temp
    } else {
      // Convert celsius to fahrenheit
      return (temp * 9/5) + 32
    }
  }
  
  // Format temperature with unit symbol
  const formatTemperature = (temp, targetUnit) => {
    const unit = targetUnit || temperatureUnit
    const convertedTemp = convertTemperature(temp, unit)
    const roundedTemp = Math.round(convertedTemp)
    
    return `${roundedTemp}°${unit === 'celsius' ? 'C' : 'F'}`
  }
  
  // Context value
  const value = {
    temperatureUnit,
    theme,
    toggleTemperatureUnit,
    toggleTheme,
    convertTemperature,
    formatTemperature
  }
  
  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}

// Custom hook for using the settings context
export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}