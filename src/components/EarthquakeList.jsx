import React from "react";

const EarthquakeList = ({ earthquakes }) => {
  return (
    <div className="list-container">
      <h2>Recent Earthquakes</h2>
      <ul>
        {earthquakes.length === 0 ? (
          <p>No earthquakes found.</p>
        ) : (
          earthquakes.map((eq) => (
            <li key={eq.id}>
              <strong>{eq.properties.place}</strong>
              <br />
              <strong>
                Magnitude: {eq.properties.mag} |{" "}
                {new Date(eq.properties.time).toLocaleString()}
              </strong>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default EarthquakeList;
