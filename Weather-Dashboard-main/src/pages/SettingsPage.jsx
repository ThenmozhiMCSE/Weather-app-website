import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap'
import { useSettings } from '../context/SettingsContext'
import { useLocation } from '../context/LocationContext'
import { useWeather } from '../context/WeatherContext'

const SettingsPage = () => {
  const { 
    temperatureUnit, 
    toggleTemperatureUnit, 
    theme, 
    toggleTheme 
  } = useSettings()
  
  const { refreshWeatherData } = useWeather()
  
  const { 
    clearSearchHistory, 
    searchHistory, 
    favoriteLocations, 
    detectUserLocation 
  } = useLocation()
  
  const handleClearSearchHistory = () => {
    if (confirm('Are you sure you want to clear your search history?')) {
      clearSearchHistory()
    }
  }
  
  return (
    <div>
      <h2 className="mb-4">Settings</h2>
      
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">Display Settings</h5>
        </Card.Header>
        <Card.Body>
          <Form>
            <Form.Group className="mb-4">
              <Form.Label>Temperature Unit</Form.Label>
              <div className="d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="temperatureUnitSwitch"
                    checked={temperatureUnit === 'fahrenheit'}
                    onChange={toggleTemperatureUnit}
                    style={{ cursor: 'pointer' }}
                  />
                  <label 
                    className="form-check-label" 
                    htmlFor="temperatureUnitSwitch"
                    style={{ cursor: 'pointer' }}
                  >
                    {temperatureUnit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
                  </label>
                </div>
              </div>
              <div className="mt-2 small text-muted">
                {temperatureUnit === 'celsius' 
                  ? 'Currently using Celsius (°C) for temperature measurements' 
                  : 'Currently using Fahrenheit (°F) for temperature measurements'}
              </div>
            </Form.Group>
            
            <Form.Group>
              <Form.Label>Theme</Form.Label>
              <div className="d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="themeSwitch"
                    checked={theme === 'dark'}
                    onChange={toggleTheme}
                    style={{ cursor: 'pointer' }}
                  />
                  <label 
                    className="form-check-label" 
                    htmlFor="themeSwitch"
                    style={{ cursor: 'pointer' }}
                  >
                    {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                  </label>
                </div>
              </div>
              <div className="mt-2 small text-muted">
                {theme === 'light'
                  ? 'Using light mode for better visibility in bright environments'
                  : 'Using dark mode to reduce eye strain in low-light environments'}
              </div>
            </Form.Group>
          </Form>
        </Card.Body>
      </Card>
      
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">Location Settings</h5>
        </Card.Header>
        <Card.Body>
          <Row className="mb-4">
            <Col sm={6}>
              <div className="d-grid">
                <Button 
                  variant="primary" 
                  onClick={detectUserLocation}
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
                    className="me-2"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
                  </svg>
                  Update Current Location
                </Button>
              </div>
              <div className="small text-muted mt-2">
                Automatically detect your current location using your device's GPS
              </div>
            </Col>
            <Col sm={6} className="mt-3 mt-sm-0">
              <div className="d-grid">
                <Button 
                  variant="outline-secondary" 
                  onClick={handleClearSearchHistory}
                  disabled={searchHistory.length === 0}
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
                    className="me-2"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  Clear Search History
                </Button>
              </div>
              <div className="small text-muted mt-2">
                Remove all {searchHistory.length} items from your recent search history
              </div>
            </Col>
          </Row>
          
          <div className="mb-2">
            <strong>Statistics:</strong>
          </div>
          <ul className="small text-muted">
            <li>Favorite locations: {favoriteLocations.length}</li>
            <li>Recent searches: {searchHistory.length}</li>
          </ul>
        </Card.Body>
      </Card>
      
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">Data Settings</h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col sm={6}>
              <div className="d-grid">
                <Button 
                  variant="primary" 
                  onClick={refreshWeatherData}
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
                    className="me-2"
                  >
                    <polyline points="1 4 1 10 7 10"></polyline>
                    <polyline points="23 20 23 14 17 14"></polyline>
                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                  </svg>
                  Refresh Weather Data
                </Button>
              </div>
              <div className="small text-muted mt-2">
                Update all weather data for the current location
              </div>
            </Col>
          </Row>
          
          <div className="mt-4">
            <Alert variant="info" className="mb-0">
              <div className="d-flex">
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="me-2 flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <div>
                  <strong>About Data</strong>
                  <p className="mb-0">
                    Weather data is provided by OpenWeatherMap API. Data is automatically updated when you change locations or units.
                  </p>
                </div>
              </div>
            </Alert>
          </div>
        </Card.Body>
      </Card>
      
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">About</h5>
        </Card.Header>
        <Card.Body>
          <p>
            <strong>WeatherVue</strong> - Version 1.0
          </p>
          <p className="mb-0">
            A comprehensive weather application providing current conditions, forecasts, and historical weather data.
          </p>
        </Card.Body>
      </Card>
    </div>
  )
}

export default SettingsPage