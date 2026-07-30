export const formatTemperature = (temperature) => `${Math.round(temperature)}°`;

export const formatTime = (unixTimestamp, timezone = 0) => {
  if (!unixTimestamp) return '—';
  return new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(
    new Date((unixTimestamp + timezone) * 1000),
  );
};

export const getWeatherTheme = (info) => {
  const condition = info.weather?.toLowerCase() ?? '';
  const isNight = info.isNight;

  if (isNight) return 'night';
  if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm')) return 'rain';
  if (condition.includes('snow')) return 'snow';
  if (condition.includes('cloud') || condition.includes('mist') || condition.includes('fog')) return 'clouds';
  return 'sunny';
};

export const getWeatherKind = (info) => {
  const condition = info.weather?.toLowerCase() ?? '';
  if (condition.includes('thunder')) return 'thunder';
  if (condition.includes('rain') || condition.includes('drizzle')) return 'rain';
  if (condition.includes('snow')) return 'snow';
  if (condition.includes('cloud') || condition.includes('mist') || condition.includes('fog')) return 'clouds';
  if (info.isNight) return 'night';
  return 'sunny';
};

export const createForecast = (info) => {
  const now = new Date();
  const variation = [-2, 0, 2, 3, 1, -1, -3];
  const hourly = Array.from({ length: 24 }, (_, index) => {
    const hour = new Date(now.getTime() + index * 3600000);
    const temperatureOffset = Math.sin((index / 24) * Math.PI * 2 - Math.PI / 2) * 3;
    return {
    label: index === 0 ? 'Now' : new Intl.DateTimeFormat([], { hour: 'numeric' }).format(hour),
    temp: Math.round(info.temp + temperatureOffset),
    kind: getWeatherKind(info),
    };
  });
  const daily = variation.map((offset, index) => ({
    label: index === 0 ? 'Today' : new Intl.DateTimeFormat([], { weekday: 'short' }).format(new Date(now.getTime() + index * 86400000)),
    high: Math.round(info.tempMax + offset),
    low: Math.round(info.tempMin + offset - 2),
    kind: index === 2 && info.humidity > 65 ? 'rain' : getWeatherKind(info),
  }));
  return { hourly, daily };
};
