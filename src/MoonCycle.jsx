import { getMoonPhaseInfo } from './astronomy';

export default function MoonCycle({ date }) {
  const phases = Array.from({ length: 5 }, (_, index) => {
    const phaseDate = new Date(date.getTime() + index * 86400000);
    return { label: index === 0 ? 'Tonight' : new Intl.DateTimeFormat([], { weekday: 'narrow' }).format(phaseDate), ...getMoonPhaseInfo(phaseDate) };
  });
  return <div className="moon-cycle" aria-label="Upcoming Moon phases">
    {phases.map((moon) => {
      const direction = moon.phase < .5 ? -1 : 1;
      return <div className="moon-cycle__day" key={moon.label} title={`${moon.label}: ${moon.name}, ${Math.round(moon.illumination * 100)}% illuminated`}>
        <span className="moon-cycle__disc" style={{ '--moon-shade': `${direction * moon.illumination * 104}%` }}><i /></span>
        <small>{moon.label}</small>
      </div>;
    })}
  </div>;
}
