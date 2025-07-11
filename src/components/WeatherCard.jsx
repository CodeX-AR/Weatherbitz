//shows weather for the current city
import React from "react";
import "./WeatherCard.css";
import {
    Sun,
    Droplets,
    ThermometerSun,
    Thermometer,
    Wind,
    MapPin,
    Snowflake,
    CloudSun,
    CloudRain,
} from "lucide-react";
import { convertTemp } from "../utils/tempUtils";


const WeatherCard = ({ weatherData, isCelsius }) => {
    try {
        if (!weatherData) return <div>No weather data</div>;

    const {
        name: name,
        main: { temp, humidity, feels_like },
        weather,
        wind: { speed },
      } = weatherData;
      

    const weatherDesc = weather[0]?.description.toLowerCase() || "";

    //Lucide icon based on weather keywords
    const getWeatherIcon = () => {
        if (weatherDesc.includes("cloud")) return <CloudSun size={90} />;
        if (weatherDesc.includes("rain")) return <CloudRain size={90} />;
        if (weatherDesc.includes("snow")) return <Snowflake size={90} />;
        if (weatherDesc.includes("clear")) return <Sun size={90} />;
        return <CloudSun size={90} />;
    };

    return (
        <>
        <div className="weather-card">
            <div className="left-section">
              <div className="city-name">
              <div className="icon">{getWeatherIcon()}</div>
                <span>{name}</span>
              </div>
              <span className="temperature">
              {Math.round(convertTemp(temp, isCelsius))}°{isCelsius ? "C" : "F"}
              </span>
          
              <div className="description">{weatherDesc}</div>
            </div>

    
            <div className="right-section">
              <div className="detail-line">
                <span className="label">Feels like:</span> 
                {Math.round(convertTemp(feels_like, isCelsius))}°{isCelsius ? "C" : "F"}
              </div>
              <div className="detail-line">
                <span className="label">Wind:</span> {speed} m/s
              </div>
              <div className="detail-line">
                <span className="label">Humidity:</span> {humidity}%
              </div>
            </div>
            </div>
        </>
      );
    } catch (error){
        return <div style={{ color: "red" }}>WeatherCard crashed: {error.message}</div>;
    }
};

export default WeatherCard;