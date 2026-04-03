import { Card, ListGroup, Button, Badge } from 'react-bootstrap'
import { useLocation } from '../context/LocationContext'

const LocationsList = ({ title, locations, showFavoriteAction = true, emptyMessage }) => {
  const { 
    setLocation, 
    addToFavorites, 
    removeFromFavorites, 
    isLocationFavorite 
  } = useLocation()
  
  if (!locations || locations.length === 0) {
    return (
      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">{title}</h5>
        </Card.Header>
        <Card.Body className="text-center py-4">
          <p className="text-muted">{emptyMessage || 'No locations found.'}</p>
        </Card.Body>
      </Card>
    )
  }
  
  return (
    <Card className="shadow-sm mb-4">
      <Card.Header className="bg-transparent d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{title}</h5>
        {title === 'Recent Searches' && locations.length > 0 && (
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={() => {
              if (confirm('Are you sure you want to clear your search history?')) {
                // This assumes there's a clearSearchHistory function in the context
                // Add it if you haven't already
                useLocation().clearSearchHistory()
              }
            }}
          >
            Clear
          </Button>
        )}
      </Card.Header>
      <ListGroup variant="flush">
        {locations.map((location, index) => (
          <ListGroup.Item 
            key={`${location.lat}-${location.lon}-${index}`}
            className="d-flex justify-content-between align-items-center"
          >
            <div 
              className="location-item cursor-pointer" 
              onClick={() => setLocation(location)}
              style={{ cursor: 'pointer' }}
            >
              <div className="fw-medium">
                {location.name}, {location.country}
                {location.isCurrentLocation && (
                  <Badge bg="info" className="ms-2">Current</Badge>
                )}
              </div>
              <div className="small text-muted">
                Lat: {location.lat.toFixed(2)}, Lon: {location.lon.toFixed(2)}
              </div>
            </div>
            
            {showFavoriteAction && (
              <div className="d-flex">
                <Button
                  variant={isLocationFavorite(location) ? 'warning' : 'outline-warning'}
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (isLocationFavorite(location)) {
                      removeFromFavorites(location)
                    } else {
                      addToFavorites(location)
                    }
                  }}
                  aria-label={isLocationFavorite(location) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill={isLocationFavorite(location) ? 'currentColor' : 'none'}
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </Button>
              </div>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  )
}

export default LocationsList