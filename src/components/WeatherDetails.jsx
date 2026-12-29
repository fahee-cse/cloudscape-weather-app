
import { Droplets, Wind, Gauge } from 'lucide-react'

function WeatherDetails({ weather }) {
  if (!weather) return null

  return (
    <div className="weather-details">

      <div className="detail-box">
        <Droplets size={28} />
        <p>Humidity</p>
        <h3>{weather.main.humidity}%</h3>
      </div>

      <div className="detail-box">
        <Wind size={28} />
        <p>Wind Speed</p>
        <h3>{weather.wind.speed} m/s</h3>
      </div>

      <div className="detail-box">
        <Gauge size={28} />
        <p>Pressure</p>
        <h3>{weather.main.pressure} hPa</h3>
      </div>

    </div>
  )
}

export default WeatherDetails
