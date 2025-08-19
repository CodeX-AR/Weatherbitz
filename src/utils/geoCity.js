const getCitySuggestions = async (query) => {
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en`);
  const data = await res.json();
  return (data?.results || []).map(loc => ({
    label: `${loc.name}, ${loc.country}`,
    name: loc.name,
    country: loc.country,
    latitude: loc.latitude,
    longitude: loc.longitude
  }));
};

export default getCitySuggestions;