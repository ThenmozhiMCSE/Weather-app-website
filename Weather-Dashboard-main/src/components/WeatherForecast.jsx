import { Card, Row, Col } from 'react-bootstrap'
import { useWeather } from '../context/WeatherContext'
import { useSettings } from '../context/SettingsContext'
import WeatherIcon from './WeatherIcon'

const WeatherForecast = () => {
  const { forecast, isLoadingForecast, forecastError } = useWeather()
  const { formatTemperature } = useSettings()
  
  if (isLoadingForecast) {
    return (
      <Card className="shadow-sm mb-4">
        <Card.Body className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading forecast...</p>
        </Card.Body>
      </Card>
    )
  }
  
  if (forecastError) {
    return (
      <Card className="shadow-sm mb-4 border-danger">
        <Card.Body className="text-center py-3">
          <div className="text-danger mb-2">
            <svg 
              width="24" 
              height="24" 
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
          <p>{forecastError}</p>
        </Card.Body>
      </Card>
    )
  }
  
  if (!forecast || !forecast.daily) {
    return null
  }
  
  // Only show the next 7 days
  const dailyForecast = forecast.daily.slice(0, 7)
  
  // Format date
  const formatDay = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString('en-US', { weekday: 'short' })
  }
  
  return (
    <Card className="shadow-sm mb-4 slide-in">
      <Card.Header className="bg-transparent">
        <h5 className="mb-0">7-Day Forecast</h5>
      </Card.Header>
      <Card.Body className="p-0">
        {dailyForecast.map((day, index) => (
          <div 
            key={day.dt} 
            className={`forecast-day p-3 ${index !== dailyForecast.length - 1 ? 'border-bottom' : ''}`}
          >
            <Row className="align-items-center">
              <Col xs={3} sm={2} className="text-center text-sm-start">
                <div className="fw-medium">{formatDay(day.dt)}</div>
              </Col>
              
              <Col xs={3} sm={2} className="text-center">
                <WeatherIcon 
                  weatherCode={day.weather[0].id} 
                  size={40}
                  animated={false}
                />
              </Col>
              
              <Col xs={6} sm={4} className="text-center text-sm-start">
                <div className="text-capitalize small">
                  {day.weather[0].description}
                </div>
              </Col>
              
              <Col xs={12} sm={4} className="text-center text-sm-end mt-2 mt-sm-0">
                <div className="d-flex justify-content-center justify-content-sm-end">
                  <div className="me-3">
                    <span className="text-primary fw-medium">
                      {formatTemperature(day.temp.max)}
                    </span>
                  </div>
                  <div className="text-muted">
                    {formatTemperature(day.temp.min)}
                  </div>
                </div>
                <div className="small text-muted d-none d-sm-block">
                  Humidity: {day.humidity}% | Wind: {day.wind_speed.toFixed(1)} m/s
                </div>
              </Col>
            </Row>
          </div>
        ))}
      </Card.Body>
    </Card>
  )
}

export default WeatherForecast