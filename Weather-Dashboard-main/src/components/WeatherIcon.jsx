import { useSettings } from '../context/SettingsContext'

// Map OpenWeatherMap weather codes to icon classes
const getIconClass = (code) => {
  // Thunderstorm
  if (code >= 200 && code < 300) {
    return 'weather-icon-thunderstorm'
  }
  // Drizzle
  else if (code >= 300 && code < 400) {
    return 'weather-icon-rainy'
  }
  // Rain
  else if (code >= 500 && code < 600) {
    return 'weather-icon-rainy'
  }
  // Snow
  else if (code >= 600 && code < 700) {
    return 'weather-icon-snowy'
  }
  // Atmosphere (fog, mist, etc)
  else if (code >= 700 && code < 800) {
    return 'weather-icon-foggy'
  }
  // Clear
  else if (code === 800) {
    return 'weather-icon-sunny'
  }
  // Clouds
  else if (code > 800 && code < 900) {
    return 'weather-icon-cloudy'
  }
  
  return ''
}

// Map OpenWeatherMap weather codes to icon paths
const getIconPath = (code, theme) => {
  const isDark = theme === 'dark'
  
  // Thunderstorm
  if (code >= 200 && code < 300) {
    return `https://openweathermap.org/img/wn/11d@2x.png`
  }
  // Drizzle
  else if (code >= 300 && code < 400) {
    return `https://openweathermap.org/img/wn/09d@2x.png`
  }
  // Rain
  else if (code >= 500 && code < 600) {
    if (code === 511) {
      return `https://openweathermap.org/img/wn/13d@2x.png` // Freezing rain
    }
    return `https://openweathermap.org/img/wn/10d@2x.png`
  }
  // Snow
  else if (code >= 600 && code < 700) {
    return `https://openweathermap.org/img/wn/13d@2x.png`
  }
  // Atmosphere (fog, mist, etc)
  else if (code >= 700 && code < 800) {
    return `https://openweathermap.org/img/wn/50d@2x.png`
  }
  // Clear
  else if (code === 800) {
    return `https://openweathermap.org/img/wn/01d@2x.png`
  }
  // Clouds
  else if (code > 800 && code < 900) {
    if (code === 801) {
      return `https://openweathermap.org/img/wn/02d@2x.png` // Few clouds
    } else if (code === 802) {
      return `https://openweathermap.org/img/wn/03d@2x.png` // Scattered clouds
    } else {
      return `https://openweathermap.org/img/wn/04d@2x.png` // Broken/overcast clouds
    }
  }
  
  return `https://openweathermap.org/img/wn/01d@2x.png` // Default to clear
}

const WeatherIcon = ({ weatherCode, size = 50, animated = true }) => {
  const { theme } = useSettings()
  const iconClass = getIconClass(weatherCode)
  
  return (
    <img
      src={getIconPath(weatherCode, theme)}
      alt="Weather icon"
      width={size}
      height={size}
      className={`weather-icon ${animated ? iconClass : ''}`}
    />
  )
}

export default WeatherIcon