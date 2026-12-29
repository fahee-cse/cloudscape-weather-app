
import { useState } from 'react'
import { CloudSun, MapPin, LoaderCircle } from 'lucide-react'

import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import WeatherDetails from './components/WeatherDetails'
import Forecast from './components/Forecast'

import './App.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [locationLoading, setLocationLoading] = useState(false)

  // Determine weather theme
  const getSkyTheme = () => {
    if (!weather) return 'default-sky'

    const condition = weather.weather[0].main.toLowerCase()

    if (condition === 'clear') return 'sunny'
    if (condition === 'clouds') return 'cloudy'
    if (condition === 'rain' || condition === 'drizzle') return 'rainy'
    if (condition === 'thunderstorm') return 'stormy'
    if (condition === 'snow') return 'snowy'

    if (
      condition === 'mist' ||
      condition === 'fog' ||
      condition === 'haze' ||
      condition === 'smoke'
    ) return 'misty'

    return 'default-sky'
  }

  // Fetch weather using city or coordinates
  const fetchWeather = async (coordinates = null) => {
    if (!coordinates && !city.trim()) {
      setError('Please enter a city name.')
      return
    }

    if (!API_KEY) {
      setError('API key is missing. Check your .env.local file.')
      return
    }

    setLoading(true)
    setError('')
    setWeather(null)
    setForecast([])

    try {
      const locationQuery = coordinates
        ? `lat=${coordinates.latitude}&lon=${coordinates.longitude}`
        : `q=${encodeURIComponent(city.trim())}`

      // Current weather
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?${locationQuery}&appid=${API_KEY}&units=metric`
      )

      const weatherData = await weatherResponse.json()

      if (!weatherResponse.ok) {
        throw new Error(weatherData.message || 'Unable to find weather.')
      }

      let locationName = weatherData.name

// Get a more specific locality for current location searches
if (coordinates) {
  try {
    const locationResponse = await fetch(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${coordinates.latitude}&lon=${coordinates.longitude}&limit=1&appid=${API_KEY}`
    )

    if (locationResponse.ok) {
      const locationData = await locationResponse.json()

      if (locationData.length > 0) {
        locationName = locationData[0].name
      }
    }
  } catch (locationError) {
    console.log('Reverse geocoding unavailable:', locationError)
  }
}

setWeather({
  ...weatherData,
  name: locationName
})

setCity(locationName)

      // Five-day forecast
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?${locationQuery}&appid=${API_KEY}&units=metric`
      )

      const forecastData = await forecastResponse.json()

      if (!forecastResponse.ok) {
        throw new Error(forecastData.message || 'Unable to load forecast.')
      }

      // Group forecast by date
      const grouped = {}

      forecastData.list.forEach((item) => {
        const date = item.dt_txt.split(' ')[0]

        if (!grouped[date]) {
          grouped[date] = []
        }

        grouped[date].push(item)
      })

      // Select entry closest to midday
      const dailyForecast = Object.entries(grouped)
        .map(([date, entries]) => {
          const midday = entries.reduce((closest, item) => {
            const hour = Number(item.dt_txt.split(' ')[1].slice(0, 2))

            const closestHour = Number(
              closest.dt_txt.split(' ')[1].slice(0, 2)
            )

            return Math.abs(hour - 12) < Math.abs(closestHour - 12)
              ? item
              : closest
          })

          return {
            date,
            temp: Math.round(midday.main.temp),
            icon: midday.weather[0].icon,
            description: midday.weather[0].description
          }
        })
        .slice(0, 5)

      setForecast(dailyForecast)

    } catch (err) {
      setWeather(null)
      setForecast([])
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
      setLocationLoading(false)
    }
  }

  // Get user's current location
  const handleLocation = () => {
    setError('')

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setLocationLoading(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }

        fetchWeather(coordinates)
      },

      (err) => {
        setLocationLoading(false)

        if (err.code === 1) {
          setError('Location permission denied. Please allow location access.')
        } else if (err.code === 2) {
          setError('Your current location could not be determined.')
        } else {
          setError('Location request timed out. Please try again.')
        }
      },

     {
  enableHighAccuracy: true,
  timeout: 20000,
  maximumAge: 0
}
    )
  }

  return (
    <div className={`app ${getSkyTheme()}`}>

      {/* Animated weather layers */}
      <div className="rain-layer rain-back"></div>
      <div className="rain-layer rain-front"></div>
      <div className="lightning-flash"></div>

      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <CloudSun size={32} />
          <span>Cloudscape</span>
        </div>

        <p className="tagline">
          Every sky has a story. Discover yours.
        </p>
      </header>

      <main>

        {/* Welcome section */}
        <section className="hero">
          <p className="eyebrow">
            YOUR PERSONAL WEATHER COMPANION
          </p>

          <h1>
            Find your perfect <br />
            <span>weather moment.</span>
          </h1>

          <p className="hero-description">
            Discover the weather around you and explore
            what the sky has in store.
          </p>
        </section>

        {/* City search */}
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={() => fetchWeather()}
        />

        {/* Current location button */}
        <div className="location-container">
          <button
            className="location-button"
            onClick={handleLocation}
            disabled={locationLoading || loading}
          >
            {locationLoading ? (
              <LoaderCircle size={18} className="location-spinner" />
            ) : (
              <MapPin size={18} />
            )}

            {locationLoading
              ? 'Finding your location...'
              : 'Use My Location'}
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="loading-message">
            ☁️ Looking at the skies...
          </p>
        )}

        {/* Errors */}
        {error && (
          <p className="error-message">{error}</p>
        )}

        {/* Weather information */}
        <WeatherCard weather={weather} />

        <WeatherDetails weather={weather} />

        <Forecast forecast={forecast} />

      </main>

      <footer>
        Made with ☁️ and a little sunshine.
      </footer>

    </div>
  )
}

export default App
