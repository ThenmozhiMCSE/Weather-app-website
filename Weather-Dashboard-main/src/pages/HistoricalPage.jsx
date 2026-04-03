import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { useLocation } from '../context/LocationContext'
import HistoricalChart from '../components/HistoricalChart'
import CurrentWeather from '../components/CurrentWeather'
import { useSettings } from "../context/SettingsContext";

const HistoricalPage = () => {
  const { currentLocation, locationError, detectUserLocation } = useLocation()
  
  useEffect(() => {
    // Attempt to get user's location if no current location
    if (!currentLocation && !locationError) {
      detectUserLocation()
    }
  }, [currentLocation, locationError, detectUserLocation])
  
  if (!currentLocation) {
    return (
      <div className="text-center py-5">
        <Alert variant="info">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="me-2"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          Please select a location to view historical weather data.
        </Alert>
      </div>
    )
  }
  
  return (
    <div>
      <h2 className="mb-4">Historical Weather Data</h2>
      
      <CurrentWeather />
      
      <HistoricalChart />
      
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-transparent">
          <h5 className="mb-0">About Historical Data</h5>
        </div>
        <div className="card-body">
          <p>
            The chart above shows the temperature and humidity trends for the past 7 days in {currentLocation.name}.
            This historical data can help you understand recent weather patterns and trends.
          </p>
          <p className="mb-0">
            <strong>Data points:</strong>
          </p>
          <ul>
            <li>Daily temperature (°{useSettings().temperatureUnit === 'celsius' ? 'C' : 'F'})</li>
            <li>"Feels like" temperature</li>
            <li>Humidity percentage</li>
          </ul>
          <p className="small text-muted mb-0">
            Data provided by OpenWeatherMap API. Historical data may have limited accuracy in some regions.
          </p>
        </div>
      </div>
    </div>
  )
}

export default HistoricalPage