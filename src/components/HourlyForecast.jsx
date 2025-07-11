//holds multiple forecast cards (hourly/ daily)
import React from "react";
import "./HourlyForecast.css";
import {
  Sun,
  CloudSun,
  CloudRain,
  Snowflake,
  Cloud,
  Zap,
  Droplets
} from "lucide-react";
import { convertTemp } from "../utils/tempUtils";


const getLucideIcon = (desc) => {
  const lower = desc.toLowerCase();
  if (lower.includes("clear")) return <Sun size={28} />;
  if (lower.includes("cloud")) return <CloudSun size={28} />;
  if (lower.includes("rain")) return <CloudRain size={28} />;
  if (lower.includes("thunder")) return <Zap size={28} />;
  if (lower.includes("snow")) return <Snowflake size={28} />;
  if (lower.includes("drizzle")) return <Droplets size={28} />;
  return <Cloud size={28} />;
};

const HourlyForecast = ({ data, isCelsius }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="hourly-container">
      <div className="hourly-title">Hourly Forecast</div>
      <div className="hourly-scroll">
        {data.map((hour, index) => (
          <div className="hour-box" key={index}>
            <div className="hour-time">{hour.time}</div>
            <div className="hour-icon">{getLucideIcon(hour.description)}</div>
            <div className="hour-temp">
            {Math.round(convertTemp(hour.temp, isCelsius))}°{isCelsius ? "C" : "F"}
              </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
