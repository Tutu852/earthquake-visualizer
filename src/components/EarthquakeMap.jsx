import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const EarthquakeMap = ({ earthquakes }) => {
  return (
    <MapContainer
      center={[20, 0]} 
      zoom={2}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {earthquakes.map((eq) => {
        const [lng, lat] = eq.geometry.coordinates;
        return (
          <Marker key={eq.id} position={[lat, lng]}>
            <Popup>
              <strong>{eq.properties.place}</strong>
              <br />
              Magnitude: {eq.properties.mag}
              <br />
              Time: {new Date(eq.properties.time).toLocaleString()}
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default EarthquakeMap;
