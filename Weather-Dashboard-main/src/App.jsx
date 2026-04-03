import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import HistoricalPage from './pages/HistoricalPage'
import FavoritesPage from './pages/FavoritesPage'
import SettingsPage from './pages/SettingsPage'
import { useLocation } from './context/LocationContext'
import './App.css'

function App() {
  const { detectUserLocation } = useLocation()

  useEffect(() => {
    // Attempt to get user's location when app first loads
    detectUserLocation()
  }, [detectUserLocation])

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <Container className="py-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/historical" element={<HistoricalPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </div>
  )
}

export default App