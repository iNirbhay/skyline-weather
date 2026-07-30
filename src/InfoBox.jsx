import { motion } from 'framer-motion';
import AirRoundedIcon from '@mui/icons-material/AirRounded';
import CompressRoundedIcon from '@mui/icons-material/CompressRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import OpacityRoundedIcon from '@mui/icons-material/OpacityRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import WbCloudyRoundedIcon from '@mui/icons-material/WbCloudyRounded';
import WbTwilightRoundedIcon from '@mui/icons-material/WbTwilightRounded';
import MetricTile from './MetricTile';
import WeatherIcon from './WeatherIcon';
import { formatTemperature, formatTime, getWeatherKind } from './weatherUtils';
import './InfoBox.css';

export default function InfoBox({ info, loading }) {
  const kind = getWeatherKind(info);
  const metrics = [
    { icon: <OpacityRoundedIcon />, label: 'Humidity', value: `${info.humidity}%`, detail: 'Relative humidity' },
    { icon: <CompressRoundedIcon />, label: 'Pressure', value: `${info.pressure} hPa`, detail: 'Air pressure' },
    { icon: <AirRoundedIcon />, label: 'Wind', value: `${Math.round(info.windSpeed * 3.6)} km/h`, detail: 'Wind speed' },
    { icon: <VisibilityRoundedIcon />, label: 'Visibility', value: `${(info.visibility / 1000).toFixed(1)} km`, detail: 'Clear distance' },
    { icon: <WbCloudyRoundedIcon />, label: 'Cloud cover', value: `${info.cloudCover}%`, detail: 'Sky coverage' },
    { icon: <ExploreRoundedIcon />, label: 'Range', value: `${formatTemperature(info.tempMin)} — ${formatTemperature(info.tempMax)}`, detail: 'Today' },
  ];
  return (
    <motion.section className="weather-card" aria-live="polite" initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: loading ? 0.62 : 1, y: 0, scale: 1 }} transition={{ duration: 0.55, ease: 'easeOut' }} whileHover={{ y: -5 }}>
      <div className="weather-card__topline"><span>Current weather</span><span>{info.country}</span></div>
      <div className="weather-hero">
        <div><p className="weather-city">{info.city}</p><p className="weather-description">{info.weather}</p></div>
        <WeatherIcon kind={kind} size="hero" label={info.weather} />
      </div>
      <div className="temperature-row"><motion.p className="temperature" key={Math.round(info.temp)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>{formatTemperature(info.temp)}</motion.p><div><p>Feels like {formatTemperature(info.feelsLike)}</p><p>H {formatTemperature(info.tempMax)} · L {formatTemperature(info.tempMin)}</p></div></div>
      <div className="sun-row"><span><WbTwilightRoundedIcon /> Sunrise <strong>{formatTime(info.sunrise, info.timezone)}</strong></span><span><WbTwilightRoundedIcon className="sunset-icon" /> Sunset <strong>{formatTime(info.sunset, info.timezone)}</strong></span></div>
      <div className="metrics-grid">{metrics.map((metric) => <MetricTile key={metric.label} {...metric} />)}</div>
    </motion.section>
  );
}
