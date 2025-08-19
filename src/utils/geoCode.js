const getGeoDetails = async (city) => {
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`);
    const data = await res.json();
    const location = data?.results?.[0];

    if (!location) {
      console.warn("No results from geocoding API");
      return null;
    }

    return {
      lat: location.latitude,
      lon: location.longitude,
      name: location.name,
      country: location.country,
      displayName: `${location.name}, ${location.admin1 ?? ""}, ${location.country}`,
    };
  } catch (err) {
    console.error("Failed to get coordinates for city:", err);
    return { lat: null, lon: null };
  }
};

export default getGeoDetails;
