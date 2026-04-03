import { useState, useEffect, useRef } from 'react'
import { Form, Button, ListGroup, Spinner } from 'react-bootstrap'
import { geocodeCity } from '../api/weatherService'
import { useLocation } from '../context/LocationContext'

const SearchBar = ({ onClose }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const { setLocation, searchHistory } = useLocation()
  const inputRef = useRef(null)
  
  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])
  
  // Handle search submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!query.trim()) return
    
    setIsLoading(true)
    setError(null)
    
    try {
      const data = await geocodeCity(query)
      setResults(data)
      
      if (data.length === 0) {
        setError('No locations found. Try another search term.')
      }
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to search for locations. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }
  
  // Handle selecting a location
  const handleSelectLocation = (location) => {
    setLocation({
      name: location.name,
      country: location.country,
      lat: location.lat,
      lon: location.lon
    })
    
    setQuery('')
    setResults([])
    
    if (onClose) {
      onClose()
    }
  }
  
  return (
    <div className="search-bar">
      <Form onSubmit={handleSubmit} className="d-flex">
        <Form.Control
          ref={inputRef}
          type="search"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search for a city"
          className="me-2"
        />
        <Button 
          type="submit" 
          variant="primary"
          disabled={isLoading || !query.trim()}
        >
          {isLoading ? (
            <Spinner 
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
            />
          ) : (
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
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          )}
          <span className="visually-hidden">Search</span>
        </Button>
        {onClose && (
          <Button 
            variant="outline-secondary" 
            onClick={onClose}
            className="ms-1"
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
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span className="visually-hidden">Close</span>
          </Button>
        )}
      </Form>
      
      {error && (
        <div className="text-danger mt-2 small">
          {error}
        </div>
      )}
      
      {results.length > 0 && (
        <ListGroup className="mt-2 search-results">
          {results.map((result, index) => (
            <ListGroup.Item 
              key={`${result.lat}-${result.lon}-${index}`}
              action
              onClick={() => handleSelectLocation(result)}
              className="d-flex justify-content-between align-items-center"
            >
              <div>
                <div className="fw-medium">{result.name}</div>
                <div className="small text-muted">
                  {result.state ? `${result.state}, ` : ''}
                  {result.country}
                </div>
              </div>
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
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
      
      {/* Show recent searches when no results are displayed */}
      {query === '' && searchHistory.length > 0 && (
        <div className="mt-3">
          <h6 className="text-muted mb-2">Recent searches</h6>
          <ListGroup className="search-history">
            {searchHistory.slice(0, 5).map((location, index) => (
              <ListGroup.Item
                key={`${location.lat}-${location.lon}-${index}`}
                action
                onClick={() => handleSelectLocation(location)}
                className="d-flex justify-content-between align-items-center py-2"
              >
                <div>
                  <div className="small">{location.name}</div>
                  <div className="small text-muted">{location.country}</div>
                </div>
                <svg 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </div>
      )}
    </div>
  )
}

export default SearchBar