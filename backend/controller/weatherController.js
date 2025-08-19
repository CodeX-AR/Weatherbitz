const axios = require("axios");
const API_KEY = process.env.TOMORROW_API_KEY;


// Build API request
const fetchWeatherData = async (lat, lon, timesteps, fields) => {
  const response = await axios.get("https://api.tomorrow.io/v4/weather/forecast", {
    params: {
      location: `${lat},${lon}`,
      timesteps,
      apikey: API_KEY,
      fields,
      
    }
  });
  return response.data;
};

//Current Weather
const getCurrentWeather = async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon is required" });
  console.log("Route loaded")
  try {
    const data = await fetchWeatherData(lat, lon , "1h", "temperature,humidity,weatherCode");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch current weather", details: error.message });
  }
};

// Hourly Forecast
const getHourlyForecast = async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon is required" });

  try {
    const data = await fetchWeatherData(lat, lon, "1h", "temperature,weatherCode,humidity");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hourly forecast", details: error.message });
  }
};

// 7-Day Forecast
const getDailyForecast = async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon is required" });

  try {
    const data = await fetchWeatherData(lat, lon, "1d", "temperatureMax,temperatureMin,weatherCode");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch daily forecast", details: error.message });
  }
};

//UV Index
const getUVIndex = async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon is required" });

  try {
    const data = await fetchWeatherData(lat, lon, "1h", "uvIndex");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch UV index", details: error.message });
  }
};

//Air Quality Index (AQI)
const getAQI = async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon is required" });

  try {
    const data = await fetchWeatherData(lat, lon, "1h", "airQuality");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch AQI", details: error.message });
  }
};

module.exports = {
  getCurrentWeather,
  getHourlyForecast,
  getDailyForecast,
  getUVIndex,
  getAQI
};
