import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import WeatherCard from './components/WeatherCard';
import Header from './components/Header';
import TipCard from './components/TipCard';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import AirAndUV from './components/AirAndUV';
import WeatherEffect from './background/WeatherEffect';

function App() {
  //Header Component
  const [dark, setDark] = useState(false);
  const [isCelsius, setCelsius] = useState(true);

    //SearchBar Component
    const [city, setCity] = useState('');

    const handleSearch = (city) => {
      setCity(city)
      console.log('searching for the city')
  
    };

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark]);


  const toggleDarkMode = () => setDark(prev => !prev);
  const toggleUnit = () => setCelsius(prev => !prev);


  //WeatherCard Component
  const [weatherData, setWeatherData] = useState(null);
  const weatherDesc = weatherData?.weather?.[0]?.description.toLowerCase() || "";

  const onSearch = async () => {
    if (!city) return;
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
    );
    const data = await res.json();
    setWeatherData(data);
  };

  const mockData = {
    name: "New York",
    main: { temp: 28, humidity: 70, feels_like: 26 },
    weather: [{ description: "rain", icon: "01d" }],
    wind: { speed: 5 },
  };

  //hourlyForecast Card

  const hourlyMock = [
    { time: "12PM", temp: 28, description: "clear sky" },
    { time: "1PM", temp: 29, description: "few clouds" },
    { time: "2PM", temp: 30, description: "rain" },
    { time: "3PM", temp: 27, description: "thunderstorm" },
    { time: "4PM", temp: 28, description: "clear sky" },
    { time: "5PM", temp: 29, description: "few clouds" },
    { time: "6PM", temp: 30, description: "rain" },
    { time: "7PM", temp: 27, description: "thunderstorm" },
    { time: "8PM", temp: 26, description: "scattered clouds" },
    { time: "9PM", temp: 25, description: "clear sky" },
    { time: "10PM", temp: 25, description: "clear sky" },
    { time: "11PM", temp: 25, description: "clear sky" }
  ];

  //dailyForecast

  const dailyMock = [
    { day: "Mon", min: 22, max: 30, description: "clear sky" },
    { day: "Tue", min: 21, max: 28, description: "rain" },
    { day: "Wed", min: 20, max: 27, description: "cloudy" },
    { day: "Thu", min: 23, max: 31, description: "thunderstorm" },
    { day: "Fri", min: 24, max: 32, description: "few clouds" },
    { day: "Sat", min: 22, max: 29, description: "rain" },
    { day: "Sun", min: 21, max: 26, description: "snow" },
  ];

  //air Quality
  const airMock = {
    aqi: 85,
    pm25: 34,
    pm10: 50,
    co: 0.8,
    no2: 20,
    o3: 18,
  };


  return (
    <div className='app'>
      <WeatherEffect type={"rain"} />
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
      <WeatherCard weatherData={mockData} isCelsius={isCelsius}  />
      <HourlyForecast data={hourlyMock} isCelsius={isCelsius} />
      <AirAndUV airData={airMock} uvValue={5.2} />
      </div>

      <div className='right-column'>
      <TipCard/> 
      <DailyForecast data={dailyMock} isCelsius={isCelsius} />
      </div>
      </div>

    </div>
  );
};

export default App
