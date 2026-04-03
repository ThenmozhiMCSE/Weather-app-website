import { Row, Col, Button, Card } from 'react-bootstrap'
import { useLocation } from '../context/LocationContext'
import LocationsList from '../components/LocationsList'

const FavoritesPage = () => {
  const { favoriteLocations, detectUserLocation } = useLocation()
  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Favorite Locations</h2>
        <Button
          variant="outline-primary"
          size="sm"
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
            className="me-1"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
          </svg>
          Get My Location
        </Button>
      </div>
      
      <LocationsList 
        title="Favorite Locations" 
        locations={favoriteLocations}
        emptyMessage="You haven't added any favorite locations yet. Search for a city and click the star icon to add it to your favorites."
      />
      
      {favoriteLocations.length === 0 && (
        <Card className="shadow-sm mb-4 text-center">
          <Card.Body className="py-5">
            <svg 
              width="64" 
              height="64" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="mb-3 text-warning"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <h4>No Favorite Locations</h4>
            <p className="text-muted mb-4">
              Add locations to your favorites to quickly access their weather information.
            </p>
            <Row className="justify-content-center">
              <Col md={8}>
                <div className="d-grid gap-2">
                  <Button 
                    variant="primary"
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
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}
    </div>
  )
}

export default FavoritesPage