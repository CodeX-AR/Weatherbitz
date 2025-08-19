//holds card for 6-day forecast
import React from "react";
import "./DailyForecast.css";
import { convertTemp } from "../utils/tempUtils";
import weatherCode from "../utils/weatherCode";
import getWeatherIcon from "../utils/getWeatherIcon";


const DailyForecast = ({ data, isCelsius }) => {
    if (!data || data.length === 0) return null;

    const getWeatherImg = (code) => {
        return getWeatherIcon(code, 20);
    };

    return (
        <div className="daily-container">
            <div className="daily-title">5-Day Forecast</div>
            <div className="daily-list">
                {data.map((dayData, index) => (
                    <div className="daily-item" key={index}>
                        <div className="daily-day">{dayData.day}</div>
                        <div className="daily-icon">{getWeatherImg(dayData.description)}</div>
                        <div className="daily-temp">
                            <span className="max">
                                {Math.round(convertTemp(dayData.max, isCelsius))}°{isCelsius ? "C" : "F"}
                            </span> /{" "}
                            <span className="min">
                                {Math.round(convertTemp(dayData.min, isCelsius))}°{isCelsius ? "C" : "F"}
                            </span>
                        </div>
                        <div className="daily-desc">{weatherCode[dayData.description || "clear"]}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DailyForecast;
