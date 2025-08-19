const weatherCode = {
  1000: "Clear",
  1001: "Cloudy",
  1100: "Mostly Clear",
  1101: "Partly Cloudy",
  1102: "Mostly Cloudy",
  1103: "Partly Cloudy",
  2000: "Fog",
  2100: "Light Fog",
  3000: "Light Wind",
  3001: "Wind",
  3002: "Strong Wind",
  4000: "Drizzle",
  4001: "Rain",
  4200: "Light Rain",
  4201: "Heavy Rain",
  4203: "Partly Cloudy with Drizzle",
  4204: "Partly Cloudy with Drizzle",

  5000: "Snow",
  5001: "Flurries",
  5100: "Light Snow",
  5101: "Heavy Snow",
  5115: "Cloudy with Snow",
  5116: "Cloudy with Snow",
  5117: "Cloudy with Snow",

  8000: "Thunderstorm",
  8001: "Thunderstorm with Rain",
  8002: "Thunderstorm with Clouds",
  8003: "Thunderstorm with Rain & Clouds",
};

export default weatherCode;

export const effectMap = {
  "Rain": "rain",
  "Light Rain": "rain",
  "Heavy Rain": "rain",
  "Snow": "snow",
  "Light Snow": "snow",
  "Heavy Snow": "snow",
  "Flurries": "snow",
};