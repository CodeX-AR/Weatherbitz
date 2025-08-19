import axios from 'axios';

// Base URL from the backend
const API = axios.create({
  baseURL: "http://localhost:5000/api/weather", // adjust if deployed
});

// GET Current Weather
export const getCurrentWeather = async ({ lat, lon }) => {
  const res = await API.get(`/current?lat=${lat}&lon=${lon}`);
  console.log("API response for current weather:", res.data);
  return res.data;
};

// GET Hourly Forecast
export const getHourlyForecast = async ({ lat, lon }) => {
  const res = await API.get(`/hourly?lat=${lat}&lon=${lon}`);
  return res.data;
};

// GET Daily Forecast
export const getDailyForecast = async ({ lat, lon }) => {
  const res = await API.get(`/daily?lat=${lat}&lon=${lon}`);
  return res.data;
};

// GET UV Index
export const getUVIndex = async ({ lat, lon }) => {
  const res = await API.get(`/uv?lat=${lat}&lon=${lon}`);
  return res.data;
};

// GET AQI
export const getAQI = async ({ lat, lon }) => {
  const res = await API.get(`/aqi?lat=${lat}&lon=${lon}`);
  return res.data;
};
