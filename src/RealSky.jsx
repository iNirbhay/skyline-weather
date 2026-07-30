import { useEffect, useMemo, useState } from 'react';
import { getAstronomy } from './astronomy';

export default function RealSky({ info, isNight, skyTime }) {
  const [shootingStar, setShootingStar] = useState(false);
  const sky = useMemo(() => getAstronomy(info, skyTime), [info, skyTime]);

  useEffect(() => {
    if (!isNight || sky.isRainy) return undefined;
    let timeoutId;
    const scheduleShootingStar = () => {
      timeoutId = window.setTimeout(() => {
        setShootingStar(true);
        window.setTimeout(() => setShootingStar(false), 1200);
        scheduleShootingStar();
      }, 90000 + Math.random() * 150000);
    };
    scheduleShootingStar();
    return () => window.clearTimeout(timeoutId);
  }, [isNight, sky.isRainy]);

  if (!isNight) return null;
  const moonShadeOffset = sky.moon.illumination * 104;
  const moonDirection = sky.moon.phase < .5 ? -1 : 1;
  return <div className={`real-sky ${sky.isRainy ? 'real-sky--rain' : ''} ${sky.isFoggy ? 'real-sky--fog' : ''}`} aria-hidden="true">
    <div className="real-sky__stars" style={{ opacity: sky.starVisibility }}>
      {sky.stars.map((star) => <i className="star" key={star.name} style={{ left: `${star.x}%`, top: `${star.y}%`, '--star-size': `${1.3 + star.brightness * 2}px`, '--twinkle-delay': `${star.x / 20}s` }} />)}
    </div>
    {sky.moon.visible && <div className="moon" style={{ left: `${sky.moon.x}%`, top: `${sky.moon.y}%`, '--moon-angle': `${sky.moon.angle}deg` }}><i className="moon__shade" style={{ transform: `rotate(${sky.moon.angle}deg) translateX(${moonDirection * moonShadeOffset}%)` }} /></div>}
    <div className="real-sky__clouds" />
    {shootingStar && <i className="shooting-star" />}
  </div>;
}
