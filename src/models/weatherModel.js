
export const formatCurrentWeather = (data) => {
    const values = data?.timelines?.minutely?.[0]?.values || {};
  
    return {
      temperature: values.temperature ?? null,
      humidity: values.humidity ?? null,
      weatherCode: values.weatherCode ?? null,
    };
  };
  
  export const formatHourlyForecast = (data) => {
    const timeline = data?.timelines?.hourly || [];
  
    return timeline.map((entry) => ({
      time: entry.time,
      temperature: entry.values.temperature ?? null,
      weatherCode: entry.values.weatherCode ?? null,
      humidity: entry.values.humidity ?? null,
    }));
  };
  
  export const formatDailyForecast = (data) => {
    const timeline = data?.timelines?.daily || [];
  
    return timeline.map((entry) => ({
      date: entry.time,
      temperatureMax: entry.values.temperatureMax ?? null,
      temperatureMin: entry.values.temperatureMin ?? null,
      weatherCode: entry.values.weatherCode ?? null,
    }));
  };
  
  export const formatUVIndex = (data) => {
    const values = data?.timelines?.minutely?.[0]?.values || {};
  
    return {
      uvIndex: values.uvIndex ?? null,
    };
  };
  
  export const formatAQI = (data) => {
    const values = data?.timelines?.minutely?.[0]?.values || {};
  
    return {
      airQuality: values["epaHealthConcern"] ?? "Unknown",
    };
  };
  