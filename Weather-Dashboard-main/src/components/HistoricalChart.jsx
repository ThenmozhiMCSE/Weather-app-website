import { Card, Spinner, Alert } from 'react-bootstrap'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useWeather } from '../context/WeatherContext'
import { useSettings } from '../context/SettingsContext'
import moment from 'moment'

const HistoricalChart = () => {
  const { historicalWeather, isLoadingHistorical, historicalError } = useWeather()
  const { temperatureUnit } = useSettings()
  
  if (isLoadingHistorical) {
    return (
      <Card className="shadow-sm mb-4">
        <Card.Body className="text-center py-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-3">Loading historical data...</p>
        </Card.Body>
      </Card>
    )
  }
  
  if (historicalError) {
    return (
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Alert variant="danger">
            {historicalError}
          </Alert>
        </Card.Body>
      </Card>
    )
  }
  
  if (!historicalWeather || historicalWeather.length === 0) {
    return (
      <Card className="shadow-sm mb-4">
        <Card.Body className="text-center py-4">
          <p>No historical weather data available.</p>
        </Card.Body>
      </Card>
    )
  }
  
  // Prepare data for chart
  const chartData = historicalWeather.map(item => {
    const dayData = item.data
    return {
      date: moment(item.date).format('MMM DD'),
      temperature: dayData.current.temp,
      humidity: dayData.current.humidity,
      feelsLike: dayData.current.feels_like
    }
  }).reverse() // Show oldest to newest
  
  return (
    <Card className="shadow-sm mb-4 fade-in">
      <Card.Header className="bg-transparent">
        <h5 className="mb-0">Historical Weather (Last 7 Days)</h5>
      </Card.Header>
      <Card.Body>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart
              data={chartData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                yAxisId="left"
                tick={{ fontSize: 12 }}
                label={{ 
                  value: `Temperature (°${temperatureUnit === 'celsius' ? 'C' : 'F'})`, 
                  angle: -90,
                  position: 'insideLeft',
                  style: { textAnchor: 'middle' }
                }}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right"
                domain={[0, 100]}
                tick={{ fontSize: 12 }}
                label={{ 
                  value: 'Humidity (%)', 
                  angle: 90,
                  position: 'insideRight',
                  style: { textAnchor: 'middle' }
                }}
              />
              <Tooltip 
                formatter={(value, name) => {
                  if (name === 'humidity') {
                    return [`${value}%`, 'Humidity']
                  } else if (name === 'temperature') {
                    return [`${value}°${temperatureUnit === 'celsius' ? 'C' : 'F'}`, 'Temperature']
                  } else if (name === 'feelsLike') {
                    return [`${value}°${temperatureUnit === 'celsius' ? 'C' : 'F'}`, 'Feels Like']
                  }
                  return [value, name]
                }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="temperature"
                name="Temperature"
                stroke="#0a84ff"
                activeDot={{ r: 8 }}
                strokeWidth={2}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="feelsLike"
                name="Feels Like"
                stroke="#5ac8fa"
                strokeDasharray="5 5"
                strokeWidth={2}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="humidity"
                name="Humidity"
                stroke="#ff9500"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card.Body>
    </Card>
  )
}

export default HistoricalChart