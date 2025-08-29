// Service to fetch earthquake data from USGS API
export const fetchEarthquakes = async () => {
  try {
    const res = await fetch(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
    );
    if (!res.ok) throw new Error("Failed to fetch earthquake data");
    return await res.json();
  } catch (err) {
    console.error("Error fetching earthquake data:", err);
    throw err;
  }
};
