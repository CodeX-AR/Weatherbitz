import { useEffect, useState } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard';
import Header from './components/Header';
import TipCard from './components/TipCard';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import AirAndUV from './components/AirAndUV';
import WeatherEffect from './background/WeatherEffect';
import { useWeather } from './hooks/useWeather';
import { DEFAULT_LOCATION } from './utils/defaultCity';
import weatherCode, { effectMap } from './utils/weatherCode';


function App() {
  //Header Component
  const [dark, setDark] = useState(false);
  const [isCelsius, setCelsius] = useState(true);
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const { currentWeather, weatherData, hourlyData, dailyData, airData, uvValue } = useWeather(location);


  const toggleDarkMode = () => setDark(prev => !prev);
  const toggleUnit = () => setCelsius(prev => !prev);


  let code = currentWeather.weather.description || "4001";
  const effectType = effectMap[weatherCode[code]] || null;



  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark]);

  //SearchBar Component
  const handleSearch = async (searchCity) => {
    console.log("Selected:", searchCity);
    const newLocation = {
      name: `${searchCity.name}${searchCity.admin1 ? `, ${searchCity.admin1}` : ""}, ${searchCity.country}`,
      lat: searchCity.latitude,   // or searchCity.lat depending on API
      lon: searchCity.longitude   // or searchCity.lon
    };

    setLocation(newLocation);
  }

  //for current city
  useEffect(() => {
    const fetchCityByIP = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        if (!res.ok) throw new Error("IP fetch failed");
        const data = await res.json();

        setLocation({
          name: `${data.city}, ${data.country_name}`,
          lat: data.latitude,
          lon: data.longitude
        })
      } catch (err) {
        console.error("Could not fetch current location, using default:", err);
        // fallback
        setLocation(DEFAULT_LOCATION);
      }
    }
    fetchCityByIP();
  }, []);


  return (
    <div className='app'>
      {/* {effectType && <WeatherEffect key={effectType} type={effectType} />} */}
      <div className='page-frame'>
        <Header
          darkModeToggle={toggleDarkMode}
          isCelsius={isCelsius}
          onUnitToggle={toggleUnit}
          onSearch={handleSearch}
        />
      </div>
      <div className='weather-section'>
        <div className='left-column'>
          <WeatherCard weatherData={weatherData} isCelsius={isCelsius} />
          <HourlyForecast data={hourlyData} weatherData={weatherData} isCelsius={isCelsius} />
          <AirAndUV airData={airData} uvValue={uvValue} />
        </div>

        <div className='right-column'>
          <TipCard description={currentWeather} />
          <DailyForecast data={dailyData} isCelsius={isCelsius} />
        </div>
      </div>

    </div>
  );
};

export default App;
