import React, { useEffect, useState } from "react";
import EarthquakeMap from "./components/EarthquakeMap";
import EarthquakeList from "./components/EarthquakeList";
import { fetchEarthquakes } from "./services/earthquakeService";
import DarkModeToggle from "./components/DarkModeToggle";
import "./App.css";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [error, setError] = useState(null);
  const [magnitudeFilter, setMagnitudeFilter] = useState("all");

  useEffect(() => {
    fetchEarthquakes()
      .then((data) => setEarthquakes(data.features))
      .catch((err) => setError(err.message));
  }, []);

  const filteredEarthquakes =
    magnitudeFilter === "all"
      ? earthquakes
      : earthquakes.filter((eq) => eq.properties.mag >= Number(magnitudeFilter));

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <div className="header-content">
          <div>
          <h1>Earthquake Visualizer</h1>
        </div>
        <div className="dark-button">
          <DarkModeToggle />
        </div>
        </div>
      </header>

      <div className="content">
        {/* SIDEBAR */}
        <aside className="sidebar">
          {error ? (
            <p style={{ color: "red" }}>Error: {error}</p>
          ) : (
            <>
              {/* FILTER */}
              <div className="filter-container">
                <label htmlFor="magnitude" className="font">Magnitude:</label>
                <select
                  id="magnitude"
                  value={magnitudeFilter}
                  onChange={(e) => setMagnitudeFilter(e.target.value)}
                >
                  <option value="all">All Magnitudes</option>
                  <option value="2.5">≥ 2.5</option>
                  <option value="4.5">≥ 4.5</option>
                  <option value="6">≥ 6.0</option>
                </select>
              </div>

              {/* LIST */}
              <EarthquakeList earthquakes={filteredEarthquakes} />
            </>
          )}
        </aside>

        {/* MAP */}
        <main className="map-section">
          <EarthquakeMap earthquakes={filteredEarthquakes} />
        </main>
      </div>
    </div>
  );
}

export default App;
