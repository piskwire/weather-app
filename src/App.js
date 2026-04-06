import { useState } from "react";

const API_KEY = "6f0f00a26d818dc93c505d51ad4909c1";

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
  Haze: "🌫️",
};

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError("City not found. Please try again.");
    }
    setLoading(false);
  };

  const mainWeather = weather?.weather[0]?.main || "";
  const icon = weatherIcons[mainWeather] || "🌡️";

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>🌤️ Weather App</h1>
          <p style={styles.subtitle}>Get real-time weather for any city</p>
        </div>

        <div style={styles.searchRow}>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />
          <button style={styles.searchBtn} onClick={fetchWeather}>
            {loading ? "..." : "Search"}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}
        {loading && <p style={styles.loading}>Fetching weather data...</p>}

        {weather && !loading && (
          <div style={styles.result}>
            <div style={styles.cityRow}>
              <h2 style={styles.cityName}>
                {weather.name}, {weather.sys.country}
              </h2>
              <span style={styles.date}>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long", month: "long", day: "numeric",
                })}
              </span>
            </div>

            <div style={styles.tempBox}>
              <span style={styles.weatherIcon}>{icon}</span>
              <span style={styles.temp}>{Math.round(weather.main.temp)}°C</span>
            </div>

            <p style={styles.description}>
              {weather.weather[0].description.charAt(0).toUpperCase() +
                weather.weather[0].description.slice(1)}
            </p>

            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>🌡️</span>
                <span style={styles.statLabel}>Feels like</span>
                <span style={styles.statValue}>{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>💧</span>
                <span style={styles.statLabel}>Humidity</span>
                <span style={styles.statValue}>{weather.main.humidity}%</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>💨</span>
                <span style={styles.statLabel}>Wind</span>
                <span style={styles.statValue}>{Math.round(weather.wind.speed)} m/s</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>👁️</span>
                <span style={styles.statLabel}>Visibility</span>
                <span style={styles.statValue}>{(weather.visibility / 1000).toFixed(1)} km</span>
              </div>
            </div>
          </div>
        )}

        {!weather && !loading && !error && (
          <div style={styles.defaultState}>
            <span style={styles.defaultIcon}>🌍</span>
            <p style={styles.defaultText}>Search for a city to see the weather</p>
          </div>
        )}
      </div>

      <p style={styles.credit}>
        Built by <span style={{ color: "#a78bfa" }}>Youssef El Fakkany</span>
      </p>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0a0f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1rem", fontFamily: "'Inter', 'Segoe UI', sans-serif" },
  card: { background: "#111118", border: "1px solid rgba(108,99,255,0.2)", borderRadius: "20px", padding: "2rem", width: "100%", maxWidth: "480px", boxShadow: "0 0 40px rgba(108,99,255,0.1)" },
  header: { textAlign: "center", marginBottom: "1.5rem" },
  title: { fontSize: "1.6rem", fontWeight: "700", color: "#f0f0f5", margin: "0 0 0.25rem" },
  subtitle: { color: "#8888aa", fontSize: "0.88rem", margin: 0 },
  searchRow: { display: "flex", gap: "0.75rem", marginBottom: "1rem" },
  input: { flex: 1, background: "#1a1a24", border: "1px solid rgba(108,99,255,0.2)", borderRadius: "10px", padding: "0.75rem 1rem", color: "#f0f0f5", fontSize: "0.95rem", outline: "none" },
  searchBtn: { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "10px", padding: "0.75rem 1.25rem", fontWeight: "600", fontSize: "0.9rem", cursor: "pointer", minWidth: "80px" },
  error: { color: "#ff6b6b", fontSize: "0.88rem", textAlign: "center", margin: "0.5rem 0", background: "rgba(255,107,107,0.1)", border: "1px solid rgba(255,107,107,0.2)", borderRadius: "8px", padding: "8px" },
  loading: { color: "#8888aa", textAlign: "center", fontSize: "0.9rem", padding: "1rem" },
  result: { marginTop: "1rem" },
  cityRow: { marginBottom: "1rem" },
  cityName: { fontSize: "1.4rem", fontWeight: "700", color: "#f0f0f5", margin: "0 0 0.25rem" },
  date: { color: "#8888aa", fontSize: "0.85rem" },
  tempBox: { display: "flex", alignItems: "center", gap: "1rem", margin: "1rem 0 0.5rem" },
  weatherIcon: { fontSize: "3.5rem" },
  temp: { fontSize: "3.5rem", fontWeight: "700", color: "#f0f0f5", lineHeight: 1 },
  description: { color: "#a78bfa", fontSize: "1rem", fontWeight: "500", margin: "0 0 1.5rem" },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" },
  statCard: { background: "#1a1a24", border: "1px solid rgba(108,99,255,0.1)", borderRadius: "12px", padding: "0.875rem", display: "flex", flexDirection: "column", gap: "4px" },
  statIcon: { fontSize: "1.1rem" },
  statLabel: { color: "#8888aa", fontSize: "0.78rem", fontWeight: "500" },
  statValue: { color: "#f0f0f5", fontSize: "1.1rem", fontWeight: "600" },
  defaultState: { textAlign: "center", padding: "2rem 1rem" },
  defaultIcon: { fontSize: "3rem", display: "block", marginBottom: "0.75rem" },
  defaultText: { color: "#8888aa", fontSize: "0.95rem" },
  credit: { marginTop: "1.5rem", color: "#8888aa", fontSize: "0.8rem" },
};