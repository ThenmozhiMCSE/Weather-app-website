import { Card, Row, Col, Button } from 'react-bootstrap'
import { useWeather } from '../context/WeatherContext'
import { useSettings } from '../context/SettingsContext'
import { useLocation } from '../context/LocationContext'
import WeatherIcon from './WeatherIcon'

const CurrentWeather = () => {
  const { currentWeather, isLoadingCurrent, currentWeatherError, refreshWeatherData } = useWeather()
  const { formatTemperature } = useSettings()
  const { currentLocation, addToFavorites, removeFromFavorites, isLocationFavorite } = useLocation()
  
  if (isLoadingCurrent) {
    return (
      <Card className="current-weather-card shadow-sm mb-4">
        <Card.Body className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading current weather...</p>
        </Card.Body>
      </Card>
    )
  }
  
  if (currentWeatherError) {
    return (
      <Card className="current-weather-card shadow-sm mb-4 border-danger">
        <Card.Body className="text-center py-4">
          <div className="text-danger mb-3">
            <svg 
              width="48" 
              height="48" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h5>Error Loading Weather</h5>
          <p>{currentWeatherError}</p>
          <Button 
            variant="outline-primary" 
            onClick={refreshWeatherData}
          >
            Try Again
          </Button>
        </Card.Body>
      </Card>
    )
  }
  
  if (!currentWeather || !currentLocation) {
    return (
      <Card className="current-weather-card shadow-sm mb-4">
        <Card.Body className="text-center py-4">
          <p>No weather data available. Search for a location to see the weather.</p>
        </Card.Body>
      </Card>
    )
  }
  
  const isFavorite = isLocationFavorite(currentLocation)
  
  // Format date
  const date = new Date()
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  
  const handleShareClick = () => {
    if (navigator.share) {
      navigator.share({
        title: `Weather in ${currentLocation.name}`,
        text: `Current weather in ${currentLocation.name}: ${currentWeather.main.temp}°C, ${currentWeather.weather[0].description}`,
        url: window.location.href
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      alert('Sharing is not supported in your browser')
    }
  }
  
  return (
    <Card className="current-weather-card shadow-sm mb-4 fade-in">
      <Card.Body>
        <Row>
          <Col xs={12} md={8}>
            <div className="d-flex align-items-center mb-2">
              <h2 className="city-name mb-0">
                {currentLocation.name}, {currentLocation.country}
              </h2>
              <Button
                variant={isFavorite ? 'warning' : 'outline-warning'}
                size="sm"
                className="ms-2"
                onClick={() => {
                  if (isFavorite) {
                    removeFromFavorites(currentLocation)
                  } else {
                    addToFavorites(currentLocation)
                  }
                }}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill={isFavorite ? 'currentColor' : 'none'} 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                className="ms-2"
                onClick={handleShareClick}
                aria-label="Share weather"
              >
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
              </Button>
            </div>
            <p className="text-muted mb-3">{formattedDate}</p>
            
            <div className="d-flex align-items-center mb-4">
              <WeatherIcon 
                weatherCode={currentWeather.weather[0].id} 
                size={64} 
              />
              <div className="ms-3">
                <h1 className="temperature mb-0">
                  {formatTemperature(currentWeather.main.temp)}
                </h1>
                <p className="weather-description text-capitalize mb-0">
                  {currentWeather.weather[0].description}
                </p>
              </div>
            </div>
          </Col>
          
          <Col xs={12} md={4}>
            <div className="weather-details mt-3 mt-md-0">
              <div className="weather-detail-item mb-2">
                <div className="d-flex align-items-center">
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="me-2 text-primary"
                  >
                    <path d="M12 2v20M17 5H7M20 12h-8M17 19H7"></path>
                  </svg>
                  <span className="text-muted">Feels like</span>
                </div>
                <div className="fs-5 mt-1">
                  {formatTemperature(currentWeather.main.feels_like)}
                </div>
              </div>
              
              <div className="weather-detail-item mb-2">
                <div className="d-flex align-items-center">
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="me-2 text-primary"
                  >
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                  </svg>
                  <span className="text-muted">Humidity</span>
                </div>
                <div className="fs-5 mt-1">
                  {currentWeather.main.humidity}%
                </div>
              </div>
              
              <div className="weather-detail-item">
                <div className="d-flex align-items-center">
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="me-2 text-primary"
                  >
                    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path>
                  </svg>
                  <span className="text-muted">Wind</span>
                </div>
                <div className="fs-5 mt-1">
                  {currentWeather.wind.speed} m/s
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Card.Body>
      <Card.Footer className="bg-transparent border-top">
        <Row className="text-center">
          <Col xs={4}>
            <div className="small text-muted">Pressure</div>
            <div>{currentWeather.main.pressure} hPa</div>
          </Col>
          <Col xs={4}>
            <div className="small text-muted">Visibility</div>
            <div>{(currentWeather.visibility / 1000).toFixed(1)} km</div>
          </Col>
          <Col xs={4}>
            <div className="small text-muted">Cloudiness</div>
            <div>{currentWeather.clouds.all}%</div>
          </Col>
        </Row>
      </Card.Footer>
    </Card>
  )
}

export default CurrentWeather