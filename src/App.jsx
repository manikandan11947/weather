import { useState, useEffect } from "react";
import Weather from "./components/Weather";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const API_KEY = "c1c1944b8ece3d83c558696ef2f3b684"; // Replace with your OpenWeather key

  async function fetchWeather(query) {
    if (!query) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found!");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  }

  // 🔍 Search by city
  const handleSearch = () => {
    fetchWeather(`q=${city}`);
  };

  // 📍 Get current location weather
  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          fetchWeather(`lat=${latitude}&lon=${longitude}`);
        },
        () => setError("Location access denied.")
      );
    } else {
      setError("Geolocation not supported!");
    }
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="top-bar">
        <h1>🌤 Weather App</h1>
        <button className="mode-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleLocation}>📍 My Location</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && <Weather data={weather} />}
    </div>
  );
}

