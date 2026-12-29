
function Forecast({ forecast }) {
  if (!forecast || forecast.length === 0) return null

  // Format date into weekday name
  const getDayName = (date, index) => {
    if (index === 0) return 'Today'

    const dayDate = new Date(`${date}T12:00:00`)

    return dayDate.toLocaleDateString('en-US', {
      weekday: 'long'
    })
  }

  return (
    <section className="forecast-section">

      <div className="forecast-heading">
        <p className="forecast-subtitle">
          A LITTLE LOOK AHEAD
        </p>

        <h2>Coming Days ☁️</h2>

        <p>Here's what the sky has planned for you.</p>
      </div>

      <div className="forecast-list">

        {forecast.map((day, index) => (
          <div className="forecast-card" key={day.date}>

            <p className="forecast-day">
              {getDayName(day.date, index)}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />

            <h3>{day.temp}°</h3>

            <p className="forecast-description">
              {day.description}
            </p>

            <span className="forecast-date">
              {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                'en-US',
                {
                  day: 'numeric',
                  month: 'short'
                }
              )}
            </span>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Forecast
