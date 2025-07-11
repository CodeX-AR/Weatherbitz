//holds card for 7-day forecast
import React from "react";
import "./DailyForecast.css";
import {
    Sun,
    CloudSun,
    CloudRain,
    Snowflake,
    Cloud,
    Zap,
} from "lucide-react";
import { convertTemp } from "../utils/tempUtils";


const DailyForecast = ({ data, isCelsius }) => {
    if (!data || data.length === 0) return null;

    const getWeatherIcon = (desc) => {
        const d = desc.toLowerCase();
        if (d.includes("clear")) return <Sun size={20} />;
        if (d.includes("cloud")) return <CloudSun size={20} />;
        if (d.includes("rain")) return <CloudRain size={20} />;
        if (d.includes("snow")) return <Snowflake size={20} />;
        if (d.includes("thunder")) return <Zap size={20} />;
        return <Cloud size={20} />;
    };

    return (
        <div className="daily-container">
            <div className="daily-title">7-Day Forecast</div>
            <div className="daily-list">
                {data.map((dayData, index) => (
                    <div className="daily-item" key={index}>
                        <div className="daily-day">{dayData.day}</div>
                        <div className="daily-icon">{getWeatherIcon(dayData.description)}</div>
                        <div className="daily-temp">
                            <span className="max">
                            {Math.round(convertTemp(dayData.max, isCelsius))}°{isCelsius ? "C" : "F"}
                                </span> /{" "}
                            <span className="min">
                            {Math.round(convertTemp(dayData.min, isCelsius))}°{isCelsius ? "C" : "F"}
                                </span>
                        </div>
                        <div className="daily-desc">{dayData.description}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DailyForecast;
