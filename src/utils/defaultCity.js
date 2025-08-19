// Default Assam coordinates & city
export const DEFAULT_COORDS = { lat: 26.2006, lon: 92.9376 }; // Assam
export const DEFAULT_CITY = "Assam, India";

export const DEFAULT_LOCATION = {
  name: "Assam",
  country: "India",
  latitude: 26.2006,
  longitude: 92.9376,
  timezone: "Asia/Kolkata",
};

export const DEFAULT_CURRENT_WEATHER = {
  weather: [
    {
      description: "Rain",
    },
  ],
  main: {
    temp: 25,
    humidity: 70,
    feels_like: 25,
    time: new Date().toISOString(),
  },
  wind: {
    speed: 5,
  },
};


export const DEFAULT_WEATHER = {
  location: { name: DEFAULT_CITY, timezone: "Asia/Kolkata" },
  main: { temp: 28, humidity: 70, feels_like: 30, time: new Date().toISOString() },
  weather: [{ description: "Rain" }],
  wind: { speed: 3 },
};

export const DEFAULT_HOURLY = Array.from({ length: 12 }, (_, i) => {
  const now = new Date();
  const future = new Date(now);
  future.setHours(now.getHours() + i + 1, 0, 0, 0); // next 12 hours
  return {
    time: future.toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
    temp: 28,
    description: "Clear",
  };
});

export const DEFAULT_DAILY = Array.from({ length: 5 }, (_, i) => ({
  day: ["Mon", "Tue", "Wed", "Thu", "Fri"][i % 5],
  min: 24,
  max: 32,
  description: "1000",
}));

export const DEFAULT_AIR_UV = { aqi: 50, pm25: 20, pm10: 30, co: 0, no2: 0, o3: 0, uv: 5 };
