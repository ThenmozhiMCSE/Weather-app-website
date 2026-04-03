import axios from 'axios'

const API_KEY = 'eb85ea2d9fa59ddd7dcec16efbfc3cb6'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Create axios instance for weather API
const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY
  }
})

/**
 * Get current weather data for a specific location
 * @param {string} query - City name or coordinates (lat,lon)
 * @param {string} units - Units of measurement (metric, imperial)
 * @returns {Promise} Promise with weather data
 */
export const getCurrentWeather = async (query, units = 'metric') => {
  try {
    let params = { units }
    
    if (typeof query === 'string' && query.includes(',')) {
      // If query contains a comma, assume it's lat,lon
      const [lat, lon] = query.split(',')
      params.lat = lat.trim()
      params.lon = lon.trim()
    } else if (typeof query === 'object' && query.lat && query.lon) {
      // If query is an object with lat and lon properties
      params.lat = query.lat
      params.lon = query.lon
    } else {
      // Otherwise assume it's a city name
      params.q = query
    }
    
    const response = await weatherApi.get('/weather', { params })
    return response.data
  } catch (error) {
    console.error('Error fetching current weather:', error)
    throw error
  }
}

/**
 * Get weather forecast
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} units - Units of measurement (metric, imperial)
 * @returns {Promise} Promise with forecast data
 */
export const getWeatherForecast = async (lat, lon, units = 'metric') => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: {
        lat,
        lon,
        units
      }
    })
    
    // Process 5-day/3-hour data into daily format
    const dailyData = processForecastData(response.data)
    return {
      ...response.data,
      daily: dailyData
    }
  } catch (error) {
    console.error('Error fetching forecast:', error)
    throw error
  }
}

/**
 * Process 5-day/3-hour forecast data into daily format
 * @param {Object} data - Raw forecast data
 * @returns {Array} Array of daily forecasts
 */
const processForecastData = (data) => {
  const dailyForecasts = {}
  
  data.list.forEach(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString()
    
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = {
        dt: item.dt,
        temp: {
          min: item.main.temp,
          max: item.main.temp
        },
        humidity: item.main.humidity,
        weather: item.weather,
        wind_speed: item.wind.speed
      }
    } else {
      // Update min/max temperatures
      dailyForecasts[date].temp.min = Math.min(dailyForecasts[date].temp.min, item.main.temp)
      dailyForecasts[date].temp.max = Math.max(dailyForecasts[date].temp.max, item.main.temp)
    }
  })
  
  return Object.values(dailyForecasts)
}

/**
 * Get historical weather data
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {number} dt - Timestamp for historical data
 * @param {string} units - Units of measurement (metric, imperial)
 * @returns {Promise} Promise with historical weather data
 */
export const getHistoricalWeather = async (lat, lon, dt, units = 'metric') => {
  try {
    // Get historical data for each hour of the day
    const response = await axios.get(
      `${BASE_URL}/forecast/climate?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
    )

    // Process the data to match the expected format
    const historicalData = {
      current: {
        dt: dt,
        temp: response.data.list[0].temp.day,
        feels_like: response.data.list[0].feels_like.day,
        humidity: response.data.list[0].humidity,
        weather: [{
          id: response.data.list[0].weather[0].id,
          main: response.data.list[0].weather[0].main,
          description: response.data.list[0].weather[0].description,
          icon: response.data.list[0].weather[0].icon
        }]
      }
    }

    return historicalData
  } catch (error) {
    // If climate API fails, use current weather as fallback
    try {
      const response = await getCurrentWeather({ lat, lon }, units)
      return {
        current: {
          dt: dt,
          temp: response.main.temp,
          feels_like: response.main.feels_like,
          humidity: response.main.humidity,
          weather: response.weather
        }
      }
    } catch (secondError) {
      console.error('Error fetching historical weather:', secondError)
      throw secondError
    }
  }
}

/**
 * Geocoding API to get coordinates from city name
 * @param {string} cityName - Name of the city
 * @returns {Promise} Promise with geocoding data
 */
export const geocodeCity = async (cityName) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=5&appid=${API_KEY}`
    )
    return response.data
  } catch (error) {
    console.error('Error geocoding city:', error)
    throw error
  }
}

/**
 * Reverse geocoding to get city name from coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise} Promise with reverse geocoding data
 */
export const reverseGeocode = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
    )
    return response.data
  } catch (error) {
    console.error('Error reverse geocoding:', error)
    throw error
  }
}

export default {
  getCurrentWeather,
  getWeatherForecast,
  getHistoricalWeather,
  geocodeCity,
  reverseGeocode
}