const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = '9e5138f050b47353563531ad93a860f8';
const AIR_QUALITY_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';

const normaliseWeather = (data) => {
  const localTime = data.dt + data.timezone;
  const localSunrise = data.sys.sunrise + data.timezone;
  const localSunset = data.sys.sunset + data.timezone;
  return {
    city: data.name,
    country: data.sys.country,
    latitude: data.coord.lat,
    longitude: data.coord.lon,
    temp: data.main.temp,
    tempMin: data.main.temp_min,
    tempMax: data.main.temp_max,
    humidity: data.main.humidity,
    feelsLike: data.main.feels_like,
    pressure: data.main.pressure,
    windSpeed: data.wind.speed,
    visibility: data.visibility,
    cloudCover: data.clouds.all,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezone: data.timezone,
    weather: data.weather[0].description,
    isNight: localTime < localSunrise || localTime > localSunset,
  };
};

const fetchWeather = async (query) => {
  const response = await fetch(`${API_URL}?${query}&appid=${API_KEY}&units=metric`);
  if (!response.ok) throw new Error('Location not found');
  return normaliseWeather(await response.json());
};

export const getWeatherByCity = (cityName) => fetchWeather(`q=${encodeURIComponent(cityName)}`);

export const getWeatherByCoordinates = (latitude, longitude) => fetchWeather(`lat=${latitude}&lon=${longitude}`);

export const getAirQuality = async (latitude, longitude) => {
  const response = await fetch(`${AIR_QUALITY_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`);
  if (!response.ok) throw new Error('Air quality unavailable');
  const data = await response.json();
  const { aqi } = data.list[0].main;
  const labels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very poor'];
  return { index: aqi, label: labels[aqi - 1], pm25: Math.round(data.list[0].components.pm2_5) };
};
