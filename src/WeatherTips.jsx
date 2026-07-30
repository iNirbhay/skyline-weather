import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import UmbrellaRoundedIcon from '@mui/icons-material/UmbrellaRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import WinterIcon from '@mui/icons-material/AcUnitRounded';
import AirRoundedIcon from '@mui/icons-material/AirRounded';

const getTips = (info) => {
  const tips = [];
  const feelsLike = Math.min(info.temp, info.feelsLike);
  const condition = info.weather.toLowerCase();

  if (feelsLike >= 32) tips.push({ icon: <WaterDropRoundedIcon />, title: 'Stay hydrated', text: 'Carry water and choose shade during the warmest part of the day.' });
  else if (feelsLike <= 12 || condition.includes('snow')) tips.push({ icon: <WinterIcon />, title: 'Wear warm clothes', text: `It feels like ${Math.round(info.feelsLike)}°C. A warm jacket and layers will keep you comfortable.` });
  else if (feelsLike <= 20) tips.push({ icon: <WinterIcon />, title: 'Bring a light jacket', text: `It feels like ${Math.round(info.feelsLike)}°C. Keep an extra layer handy for cooler moments.` });
  else tips.push({ icon: <LightModeRoundedIcon />, title: 'A comfortable day', text: 'Light layers should keep you comfortable as temperatures shift.' });

  if (info.humidity > 80 || condition.includes('rain')) tips.push({ icon: <UmbrellaRoundedIcon />, title: 'Keep an umbrella close', text: 'Moist conditions can bring showers and slippery paths.' });
  else tips.push({ icon: <LightModeRoundedIcon />, title: 'Plan some time outside', text: 'Conditions look suitable for a walk, commute, or open-air plans.' });
  if (info.windSpeed * 3.6 >= 25) tips.push({ icon: <AirRoundedIcon />, title: 'Expect a breezy day', text: 'Secure loose layers and allow a little extra time for your journey.' });
  else tips.push({ icon: <AirRoundedIcon />, title: 'Easy-going winds', text: 'Wind conditions are light enough for everyday outdoor plans.' });
  return tips;
};

export default function WeatherTips({ info }) {
  return <section className="weather-tips" aria-label="Weather tips">
    <div className="section-heading"><span>Weather notes</span><small>For your day</small></div>
    <div className="tips-list">{getTips(info).map((tip) => <article className="tip" key={tip.title}><span className="tip__icon" aria-hidden="true">{tip.icon}</span><div><h3>{tip.title}</h3><p>{tip.text}</p></div></article>)}</div>
  </section>;
}
