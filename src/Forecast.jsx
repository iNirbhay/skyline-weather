import { motion } from 'framer-motion';
import WeatherIcon from './WeatherIcon';
import { createForecast } from './weatherUtils';

export default function Forecast({ info }) {
  const { hourly, daily } = createForecast(info);
  const temperatures = daily.map(({ high }) => high);
  const min = Math.min(...temperatures);
  const max = Math.max(...temperatures);

  return (
    <section className="forecast" aria-label="Weather forecast">
      <div className="section-heading"><span>24-hour forecast</span><small>Scroll to explore</small></div>
      <div className="hourly-row">
        {hourly.map((hour, index) => (
          <motion.div className="hour-card" key={`${hour.label}-${index}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
            <span>{hour.label}</span><WeatherIcon kind={hour.kind} label={hour.kind} /><strong>{hour.temp}°</strong>
          </motion.div>
        ))}
      </div>
      <div className="section-heading section-heading--daily"><span>7-day outlook</span><small>Local forecast</small></div>
      <div className="daily-list">
        {daily.map((day) => {
          const progress = max === min ? 50 : ((day.high - min) / (max - min)) * 64 + 18;
          return <div className="daily-row" key={day.label}>
            <span className="daily-row__day">{day.label}</span><WeatherIcon kind={day.kind} label={day.kind} />
            <span>{day.low}°</span><div className="temperature-track"><i style={{ width: `${progress}%` }} /></div><strong>{day.high}°</strong>
          </div>;
        })}
      </div>
    </section>
  );
}
