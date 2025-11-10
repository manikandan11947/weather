
import "./Weather.css";

export default function Weather({ data }) {
  const { name, main, weather, wind } = data;

  return (
    <div className="weather-box">
      <h2>{name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt={weather[0].description}
      />
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p>{weather[0].description}</p>

      <div className="details">
        <p>💧 Humidity: {main.humidity}%</p>
        <p>🌬 Wind: {wind.speed} m/s</p>
      </div>
    </div>
  );
}
