import { Row, Col, Button } from 'react-bootstrap'
import { useLocation } from '../context/LocationContext'
import CurrentWeather from '../components/CurrentWeather'
import WeatherForecast from '../components/WeatherForecast'
import LocationsList from '../components/LocationsList'

const HomePage = () => {
  const { currentLocation, locationError, detectUserLocation, favoriteLocations, searchHistory } = useLocation()
  
  return (
    <div>
      {locationError && (
        <div className="alert alert-warning mb-4">
          <div className="d-flex align-items-center">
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
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <div>
              <strong>Location Error:</strong> {locationError}
            </div>
          </div>
          <div className="mt-2">
            <Button 
              variant="outline-dark" 
              size="sm" 
              onClick={detectUserLocation}
            >
              Try Again
            </Button>
          </div>
        </div>
      )}
      
      {!currentLocation && !locationError && (
        <div className="text-center py-5 mb-4">
          <svg 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="mb-3 text-primary"
          >
            <path d="M17 18a5 5 0 0 0-10 0"></path>
            <line x1="12" y1="9" x2="12" y2="2"></line>
            <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"></line>
            <line x1="1" y1="18" x2="3" y2="18"></line>
            <line x1="21" y1="18" x2="23" y2="18"></line>
            <line x1="18.36" y1="11.64" x2="19.78" y2="10.22"></line>
            <line x1="23" y1="22" x2="1" y2="22"></line>
            <polyline points="8 6 12 2 16 6"></polyline>
          </svg>
          <h3>Welcome to WeatherVue</h3>
          <p className="text-muted mb-4">
            Get real-time weather information for your location
          </p>
          <Button 
            variant="primary" 
            onClick={detectUserLocation}
            className="me-2"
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
            Use My Location
          </Button>
          <Button 
            variant="outline-primary" 
            onClick={() => {
              // Trigger search bar to open in the header
              document.querySelector('.navbar button[aria-label*="Search"]')?.click()
            }}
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
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Search for a City
          </Button>
        </div>
      )}
      
      {currentLocation && (
        <>
          <CurrentWeather />
          
          <WeatherForecast />
          
          <Row>
            <Col lg={6}>
              <LocationsList 
                title="Favorite Locations" 
                locations={favoriteLocations}
                showFavoriteAction={true}
                emptyMessage="You haven't added any favorite locations yet."
              />
            </Col>
            <Col lg={6}>
              <LocationsList 
                title="Recent Searches" 
                locations={searchHistory}
                showFavoriteAction={true}
                emptyMessage="Your recent searches will appear here."
              />
            </Col>
          </Row>
        </>
      )}
    </div>
  )
}

export default HomePage