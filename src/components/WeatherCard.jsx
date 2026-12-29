
function WeatherCard({ weather }) {
  if (!weather) return null

  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <p className="description">
        {weather.weather[0].description}
      </p>

      <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>
    </div>
  )
}

export default WeatherCard
