import { useState, useEffect } from 'react';
import {
    getCurrentWeather,
    getHourlyForecast,
    getDailyForecast
} from '../api/weatherApi';
import {
    DEFAULT_WEATHER,
    DEFAULT_HOURLY,
    DEFAULT_DAILY,
    DEFAULT_AIR_UV,
    DEFAULT_LOCATION,
    DEFAULT_CURRENT_WEATHER
} from '../utils/defaultCity';

export const useWeather = (location) => {
    const [currentWeather, setCurrentWeather] = useState(DEFAULT_CURRENT_WEATHER);
    const [weatherData, setWeatherData] = useState(DEFAULT_WEATHER);
    const [hourlyData, setHourlyData] = useState(DEFAULT_HOURLY);
    const [dailyData, setDailyData] = useState(DEFAULT_DAILY);
    const [airData, setAirData] = useState(DEFAULT_AIR_UV);
    const [uvValue, setUVValue] = useState(DEFAULT_AIR_UV.uv);

    useEffect(() => {
        if (location.lat === null || location.lon === null) return;

        const fetchData = async () => {
            console.log("Fetching weather for:", location);

            try {
                const [current, hourly, daily, aqiRes, uvRes] = await Promise.all([
                    getCurrentWeather({ lat: location.lat, lon: location.lon }),
                    getHourlyForecast({ lat: location.lat, lon: location.lon }),
                    getDailyForecast({ lat: location.lat, lon: location.lon }),
                    fetch(
                        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.lat}&longitude=${location.lon}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,european_aqi`
                    ).then(async r => {
                        if (!r.ok) throw new Error(`AQI API error: ${r.status}`);
                        return r.json();
                    }),
                    fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&hourly=uv_index&timezone=auto`
                    ).then(async r => {
                        if (!r.ok) throw new Error(`UV API error: ${r.status}`);
                        return r.json();
                    }),
                ]);

                console.log("Weather API results:", { current, hourly, daily, aqiRes, uvRes });

                const currentValues = current?.timelines?.hourly?.[0]?.values;
                if (!currentValues) {
                    console.warn("No current weather values found");
                    return;
                }

                setCurrentWeather(
                    {
                        weather: [{
                            description: currentValues?.weatherCode,
                        }]
                    })

                setWeatherData({
                    location: {
                        name: location.name,
                        timezone: uvRes?.timezone
                    },
                    main: {
                        temp: currentValues?.temperature,
                        humidity: currentValues?.humidity,
                        feels_like: currentValues?.temperatureApparent,
                        time: current?.timelines?.hourly?.[0].time,
                    },
                    weather: [{
                        description: currentValues?.weatherCode,
                    }],
                    wind: {
                        speed: currentValues?.windSpeed,
                    },
                });

                const tz = uvRes?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;

                setHourlyData((hourly?.timelines?.hourly || [])
                    .filter(item => new Date(item.time).getTime() > Date.now())
                    .slice(0, 12)
                    .map(item => ({
                        time: new Date(item.time).toLocaleTimeString([], { hour: 'numeric', hour12: true, timeZone: tz, }),
                        temp: item.values.temperature,
                        description: item.values.weatherCode,
                    })));

                setDailyData((daily?.timelines?.daily || []).slice(1, 7).map(item => ({

                    day: new Date(item.time).toLocaleDateString('en-US', { weekday: 'short' }),
                    min: item.values.temperatureMin,
                    max: item.values.temperatureMax,
                    description: item.values.weatherCodeMax,

                })));

                // Set UV
                setUVValue(uvRes?.hourly?.uv_index?.[0] ?? DEFAULT_AIR_UV.uv);

                // Set AQI
                setAirData({
                    aqi: aqiRes?.hourly?.european_aqi?.[0] ?? DEFAULT_AIR_UV.aqi,
                    pm25: aqiRes?.hourly?.pm2_5?.[0] ?? DEFAULT_AIR_UV.pm25,
                    pm10: aqiRes?.hourly?.pm10?.[0] ?? DEFAULT_AIR_UV.pm10,
                    co: aqiRes?.hourly?.carbon_monoxide?.[0] ?? DEFAULT_AIR_UV.co,
                    no2: aqiRes?.hourly?.nitrogen_dioxide?.[0] ?? DEFAULT_AIR_UV.no2,
                    o3: aqiRes?.hourly?.ozone?.[0] ?? DEFAULT_AIR_UV.o3,
                });

            } catch (err) {
                console.error("Failed to fetch weather:", err);
                alert("Server is down. Showing default city weather.");
            }
        };

        fetchData();
    }, [location]);

    return { currentWeather, weatherData, hourlyData, dailyData, airData, uvValue };
};
