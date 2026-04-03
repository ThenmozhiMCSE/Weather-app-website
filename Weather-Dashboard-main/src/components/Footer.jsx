import { Container, Row, Col } from 'react-bootstrap'
import { useSettings } from '../context/SettingsContext'

const Footer = () => {
  const { theme } = useSettings()
  
  return (
    <footer className={`py-4 mt-4 border-top ${theme === 'dark' ? 'bg-dark text-light' : 'bg-light'}`}>
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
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
                <path d="M17 18a5 5 0 0 0-10 0"></path>
                <line x1="12" y1="9" x2="12" y2="2"></line>
                <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"></line>
                <line x1="1" y1="18" x2="3" y2="18"></line>
                <line x1="21" y1="18" x2="23" y2="18"></line>
                <line x1="18.36" y1="11.64" x2="19.78" y2="10.22"></line>
                <line x1="23" y1="22" x2="1" y2="22"></line>
                <polyline points="8 6 12 2 16 6"></polyline>
              </svg>
              <span className="fw-bold">WeatherVue</span>
            </div>
            <small className="text-muted">
              © {new Date().getFullYear()} WeatherVue. All rights reserved.
            </small>
          </Col>
          <Col md={6}>
            <div className="text-center text-md-end">
              <small className="text-muted">
                Powered by OpenWeatherMap API
              </small>
              <div className="mt-2">
                <a 
                  href="#" 
                  className={`text-decoration-none me-3 ${theme === 'dark' ? 'text-light' : 'text-dark'}`}
                >
                  Terms
                </a>
                <a 
                  href="#" 
                  className={`text-decoration-none me-3 ${theme === 'dark' ? 'text-light' : 'text-dark'}`}
                >
                  Privacy
                </a>
                <a 
                  href="#" 
                  className={`text-decoration-none ${theme === 'dark' ? 'text-light' : 'text-dark'}`}
                >
                  Contact
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer