import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { WeatherProvider } from './context/WeatherContext'
import { SettingsProvider } from './context/SettingsContext'
import { LocationProvider } from './context/LocationContext'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <LocationProvider>
          <WeatherProvider>
            <App />
          </WeatherProvider>
        </LocationProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>,
)