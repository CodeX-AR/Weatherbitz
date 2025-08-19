import {
  Sun,
  ThermometerSun,
  Cloud,
  CloudSnow,
  CloudDrizzle,
  CloudFog,
  CloudSun,
  CloudRain,
  Snowflake,
  CloudLightning,
  Moon,
  CloudMoon,
  Zap,
  Droplet,
} from "lucide-react";


// Determine day/night
const isDaytime = (timeString) => {
  console.log(`isDaytime input: '${timeString}'`);
  if (typeof timeString !== 'string' || !timeString.includes(' ')) {
    return false;
  }
  const [hourStr, period] = timeString.split(' ');
  if (!hourStr || !period) {
    return false;
  }

  let hour = parseInt(hourStr, 10);
  if (isNaN(hour)) {
    return false;
  }

  // Convert 12 AM to 0, and PM hours except 12 PM to 24-hour format
  if (period.toUpperCase() === 'AM' && hour === 12) {
    hour = 0;
  } else if (period.toUpperCase() === 'PM' && hour !== 12) {
    hour += 12;
  }
  return hour >= 6 && hour < 18;
}


const getWeatherIcon = (code, size, time) => {
  const isDay = isDaytime(time);

  switch (code) {
    case 1000:
      return isDay ? <ThermometerSun size={size} /> : <Moon size={size} />; // Clear
    case 1100:
      return isDay ? <Sun size={size} /> : <Moon size={size} />; // Mostly Clear
    case 1101:
    case 1103:
      return isDay ? <CloudSun size={size} /> : <CloudMoon size={size} />; // Partly Cloudy
    case 1102:
    case 1001:
      return <Cloud size={size} />; // Mostly Cloudy or Cloudy

    case 2000:
    case 2100:
      return <CloudFog size={size} />; // Fog

    case 4000:
      return <CloudDrizzle size={size} />; // Drizzle
    case 4200:
    case 4001:
    case 4201:
      return <CloudRain size={size} />; // Rain variations
    case 4203:
    case 4204:
      return isDay ? <CloudSun size={size} /> : <CloudMoon size={size} />; // Partly Cloudy + Drizzle

    case 5000:
    case 5100:
    case 5001:
      return <Snowflake size={size} />; // Light Snow or Snow
    case 5101:
      return <Snowflake size={size} />; // Heavy Snow
    case 5115:
    case 5116:
    case 5117:
      return <CloudSnow size={size} />; // Cloudy + Snow

    case 7000:
    case 7102:
      return <Droplet size={size} />

    case 8000:
    case 8002:
      return <Zap size={size} />; // Thunderstorm
    case 8001:
    case 8003:
      return <CloudLightning size={size} />; // Thunderstorm

    default:
      return <CloudDrizzle size={size} />; // Fallback icon
  }
};

export default getWeatherIcon;
