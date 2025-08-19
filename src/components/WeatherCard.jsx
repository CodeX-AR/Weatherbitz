//shows weather for the current city
import React from "react";
import "./WeatherCard.css";

import { convertTemp } from "../utils/tempUtils";
import weatherCode from "../utils/weatherCode";
import getWeatherIcon from '../utils/getWeatherIcon';



const WeatherCard = ({ weatherData, isCelsius }) => {
  try {
    if (!weatherData) return <div>No weather data</div>;

    const temperature = weatherData.main?.temp;
    const temperatureApparent = weatherData.main?.feels_like;
    const humidity = weatherData.main?.humidity;
    const windSpeed = weatherData.wind?.speed;
    const city = weatherData?.location?.name || "Assam"
    const code = weatherData.weather[0]?.description ?? 1001;
    const time = weatherData.main?.time

    const description = weatherCode[code] || "Rain";
    console.log(description);

    const cityTime = new Date().toLocaleString("en-US", {
      weekday: "long",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: weatherData?.location?.timezone || "UTC",
    })
      .replace(",", "")
      .replace(/(\w+)\s(\d+:\d+\s[APM]+)/, "$1, $2");


    return (
      <>
        <div className="weather-card">
          <div className="left-section">
            <div className="city-name">
              <div className="icon">{getWeatherIcon(code, 80, time)}</div>
              <span>{city}</span>
            </div>
            <span className="temperature">
              {Math.round(convertTemp(temperature, isCelsius))}°{isCelsius ? "C" : "F"}
            </span>

            <div className="description">{description}</div>
            <div className="description">{cityTime}</div>
          </div>


          <div className="right-section">
            <div className="detail-line">
              <span className="label">Feels like:</span>
              {Math.round(convertTemp(temperatureApparent, isCelsius))}°{isCelsius ? "C" : "F"}
            </div>
            <div className="detail-line">
              <span className="label">Wind:</span> {windSpeed} m/s
            </div>
            <div className="detail-line">
              <span className="label">Humidity:</span> {humidity}%
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    return <div style={{ color: "red" }}>WeatherCard crashed: {error.message}</div>;
  }
};

export default WeatherCard;