import { createContext, useContext, useState, useEffect } from 'react'
import { useLocation } from './LocationContext'
import { useSettings } from './SettingsContext'
import { 
  getCurrentWeather, 
  getWeatherForecast, 
  getHistoricalWeather 
} from '../api/weatherService'
import moment from 'moment'

// Create context
const WeatherContext = createContext()

// Define provider component
export const WeatherProvider = ({ children }) => {
  // Get current location from LocationContext
  const { currentLocation } = useLocation()
  
  // Get temperature unit from SettingsContext
  const { temperatureUnit } = useSettings()
  
  // Weather state
  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [historicalWeather, setHistoricalWeather] = useState(null)
  
  // Loading states
  const [isLoadingCurrent, setIsLoadingCurrent] = useState(false)
  const [isLoadingForecast, setIsLoadingForecast] = useState(false)
  const [isLoadingHistorical, setIsLoadingHistorical] = useState(false)
  
  // Error states
  const [currentWeatherError, setCurrentWeatherError] = useState(null)
  const [forecastError, setForecastError] = useState(null)
  const [historicalError, setHistoricalError] = useState(null)
  
  // Fetch current weather when location or temperature unit changes
  useEffect(() => {
    if (currentLocation) {
      fetchCurrentWeather()
    }
  }, [currentLocation, temperatureUnit])
  
  // Fetch weather forecast when location or temperature unit changes
  useEffect(() => {
    if (currentLocation) {
      fetchWeatherForecast()
    }
  }, [currentLocation, temperatureUnit])
  
  // Fetch historical weather when location or temperature unit changes
  useEffect(() => {
    if (currentLocation) {
      fetchHistoricalWeather()
    }
  }, [currentLocation, temperatureUnit])
  
  // Fetch current weather
  const fetchCurrentWeather = async () => {
    if (!currentLocation) return
    
    setIsLoadingCurrent(true)
    setCurrentWeatherError(null)
    
    try {
      const units = temperatureUnit === 'celsius' ? 'metric' : 'imperial'
      const data = await getCurrentWeather(
        { lat: currentLocation.lat, lon: currentLocation.lon },
        units
      )
      setCurrentWeather(data)
    } catch (error) {
      console.error('Error fetching current weather:', error)
      setCurrentWeatherError('Failed to load current weather data')
    } finally {
      setIsLoadingCurrent(false)
    }
  }
  
  // Fetch weather forecast
  const fetchWeatherForecast = async () => {
    if (!currentLocation) return
    
    setIsLoadingForecast(true)
    setForecastError(null)
    
    try {
      const units = temperatureUnit === 'celsius' ? 'metric' : 'imperial'
      const data = await getWeatherForecast(
        currentLocation.lat,
        currentLocation.lon,
        units
      )
      setForecast(data)
    } catch (error) {
      console.error('Error fetching forecast:', error)
      setForecastError('Failed to load forecast data')
    } finally {
      setIsLoadingForecast(false)
    }
  }
  
  // Fetch historical weather for the past 7 days
  const fetchHistoricalWeather = async () => {
    if (!currentLocation) return
    
    setIsLoadingHistorical(true)
    setHistoricalError(null)
    
    try {
      const units = temperatureUnit === 'celsius' ? 'metric' : 'imperial'
      const historicalData = []
      
      // Get data for the past 7 days
      for (let i = 1; i <= 7; i++) {
        const date = moment().subtract(i, 'days')
        const timestamp = Math.floor(date.valueOf() / 1000)
        
        const data = await getHistoricalWeather(
          currentLocation.lat,
          currentLocation.lon,
          timestamp,
          units
        )
        
        historicalData.push({
          date: date.format('YYYY-MM-DD'),
          data
        })
      }
      
      setHistoricalWeather(historicalData)
    } catch (error) {
      console.error('Error fetching historical weather:', error)
      setHistoricalError('Failed to load historical weather data')
    } finally {
      setIsLoadingHistorical(false)
    }
  }
  
  // Refresh all weather data
  const refreshWeatherData = () => {
    fetchCurrentWeather()
    fetchWeatherForecast()
    fetchHistoricalWeather()
  }
  
  // Context value
  const value = {
    currentWeather,
    forecast,
    historicalWeather,
    isLoadingCurrent,
    isLoadingForecast,
    isLoadingHistorical,
    currentWeatherError,
    forecastError,
    historicalError,
    refreshWeatherData
  }
  
  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}

// Custom hook for using the weather context
export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider')
  }
  return context
}