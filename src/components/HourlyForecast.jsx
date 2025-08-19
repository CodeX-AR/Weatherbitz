//holds multiple forecast cards (hourly/ daily)
import React from "react";
import "./HourlyForecast.css";
import { convertTemp } from "../utils/tempUtils";
import getWeatherIcon from "../utils/getWeatherIcon";


const getLucideIcon = (code, size, time) => {
  return getWeatherIcon(code, size, time);
};

const HourlyForecast = ({ data, isCelsius }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="hourly-container">
      <div className="hourly-title">Hourly Forecast</div>
      <div className="hourly-scroll">
      {data.map((hourData, index) => {
          return (
            <div className="hour-box" key={index}>
              <div className="hour-time">{hourData.time}</div>
              <div className="hour-icon">
                {getLucideIcon(hourData.description, 28, hourData.time)}
              </div>
              <div className="hour-temp">
                {Math.round(convertTemp(hourData.temp, isCelsius))}°{isCelsius ? "C" : "F"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
