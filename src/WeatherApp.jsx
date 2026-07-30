import { useEffect, useState } from 'react';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import Forecast from './Forecast';
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';
import WeatherTips from './WeatherTips';
import { getWeatherByCoordinates } from './weatherApi';
import RealSky from './RealSky';
import MoonCycle from './MoonCycle';
import { getWeatherTheme } from './weatherUtils';
import './WeatherApp.css';

const INITIAL_WEATHER = { city: 'Delhi', country: 'IN', latitude: 28.61, longitude: 77.21, feelsLike: 38.44, humidity: 54, pressure: 1006, windSpeed: 3.1, visibility: 8000, cloudCover: 38, temp: 33.42, tempMax: 33.42, tempMin: 29.42, sunrise: 1784750272, sunset: 1784798256, timezone: 19800, weather: 'scattered clouds', isNight: false };
const locationIsSupported = typeof navigator !== 'undefined' && 'geolocation' in navigator;

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(INITIAL_WEATHER);
  const [loading, setLoading] = useState(false);
  const [skyTime, setSkyTime] = useState(() => new Date());
  const now = Math.floor(skyTime.getTime() / 1000);
  const isNight = now < weatherInfo.sunrise || now > weatherInfo.sunset;
  const theme = getWeatherTheme({ ...weatherInfo, isNight });
  const cityTime = new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(skyTime.getTime() + weatherInfo.timezone * 1000));

  useEffect(() => {
    if (!locationIsSupported) return;
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setLoading(true);
        try {
          setWeatherInfo(await getWeatherByCoordinates(coords.latitude, coords.longitude));
        } finally {
          setLoading(false);
        }
      },
      () => {},
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => setSkyTime(new Date()), 60000);
    return () => window.clearInterval(intervalId);
  }, []);
  return <main className={`weather-app weather-app--${theme}`}>
    <div className="weather-app__aurora" aria-hidden="true" />
    <RealSky info={weatherInfo} isNight={isNight} skyTime={skyTime} />
    <div className="weather-shell">
      <header className="app-header"><div className="brand"><CloudRoundedIcon /><span>Skyline</span></div><div className="header-sky"><p aria-label={`Local time in ${weatherInfo.city}`}>{weatherInfo.city} · {cityTime}</p>{isNight && <MoonCycle date={skyTime} />}</div></header>
      <section className="intro"><p className="eyebrow">LIVE CONDITIONS</p><h1>Your weather,<br /><em>at a glance.</em></h1><p className="intro__copy">Search any city to see a detailed view of the sky, air, and day ahead.</p></section>
      <SearchBox updateInfo={setWeatherInfo} loading={loading} setLoading={setLoading} />
      <div className="dashboard"><InfoBox info={weatherInfo} loading={loading} /><div className="dashboard__right"><Forecast info={weatherInfo} /><WeatherTips info={weatherInfo} /></div></div>
    </div>
  </main>;
}
