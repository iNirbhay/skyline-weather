import * as SunCalc from 'suncalc';

const STAR_CATALOG = [
  ['Sirius', 6.75, -16.72, 1], ['Canopus', 6.4, -52.7, .7], ['Arcturus', 14.26, 19.18, .7], ['Vega', 18.62, 38.78, .7],
  ['Capella', 5.28, 46, .65], ['Rigel', 5.24, -8.2, .65], ['Procyon', 7.66, 5.23, .6], ['Achernar', 1.63, -57.24, .6],
  ['Betelgeuse', 5.92, 7.41, .6], ['Hadar', 14.06, -60.37, .58], ['Altair', 19.85, 8.87, .57], ['Acrux', 12.44, -63.1, .57],
  ['Aldebaran', 4.6, 16.51, .55], ['Spica', 13.42, -11.16, .53], ['Antares', 16.49, -26.43, .53], ['Pollux', 7.76, 28.03, .52],
  ['Fomalhaut', 22.96, -29.62, .5], ['Deneb', 20.69, 45.28, .5], ['Mimosa', 12.8, -59.69, .48], ['Regulus', 10.14, 11.97, .48],
  ['Adhara', 6.98, -28.97, .47], ['Castor', 7.58, 31.89, .46], ['Gacrux', 12.52, -57.11, .45], ['Shaula', 17.56, -37.1, .44],
  ['Bellatrix', 5.42, 6.35, .42], ['Elnath', 5.44, 28.61, .42], ['Alnilam', 5.6, -1.2, .4], ['Alnitak', 5.68, -1.94, .4],
  ['Dubhe', 11.06, 61.75, .4], ['Merak', 11.03, 56.38, .38], ['Alioth', 12.9, 55.96, .38], ['Mizar', 13.4, 54.93, .36],
  ['Alkaid', 13.79, 49.31, .36], ['Polaris', 2.53, 89.26, .38], ['Suhail', 9.13, -43.43, .35], ['Rasalhague', 17.58, 12.56, .34],
];

const radians = (degrees) => (degrees * Math.PI) / 180;
const degrees = (radiansValue) => (radiansValue * 180) / Math.PI;
const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor;

const localSiderealTime = (date, longitude) => {
  const julianDays = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  return modulo(18.697374558 + 24.06570982441908 * julianDays + longitude / 15, 24);
};

const projectStar = ([name, rightAscension, declination, brightness], date, latitude, longitude) => {
  const hourAngle = radians((localSiderealTime(date, longitude) - rightAscension) * 15);
  const latitudeRad = radians(latitude);
  const declinationRad = radians(declination);
  const altitude = Math.asin(Math.sin(latitudeRad) * Math.sin(declinationRad) + Math.cos(latitudeRad) * Math.cos(declinationRad) * Math.cos(hourAngle));
  if (altitude <= radians(3)) return null;
  const azimuth = Math.atan2(-Math.sin(hourAngle), Math.tan(declinationRad) * Math.cos(latitudeRad) - Math.sin(latitudeRad) * Math.cos(hourAngle));
  return {
    name,
    brightness,
    x: 50 + (azimuth / Math.PI) * 48,
    y: 89 - (degrees(altitude) / 90) * 80,
  };
};

export const getAstronomy = (info, date) => {
  const latitude = info.latitude ?? 28.61;
  const longitude = info.longitude ?? 77.21;
  const moonPosition = SunCalc.getMoonPosition(date, latitude, longitude);
  const moonIllumination = SunCalc.getMoonIllumination(date);
  const condition = info.weather.toLowerCase();
  const isRainy = condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm');
  const isFoggy = condition.includes('fog') || condition.includes('mist') || condition.includes('haze');
  const cloudFactor = Math.max(0, 1 - info.cloudCover / 115);
  const starVisibility = isRainy ? 0.02 : Math.max(.08, cloudFactor * (1 - moonIllumination.fraction * .42));
  const stars = STAR_CATALOG.map((star) => projectStar(star, date, latitude, longitude)).filter(Boolean).filter((_, index) => modulo(index * .61803398875, 1) < starVisibility);
  const moonAltitude = degrees(moonPosition.altitude);
  const moonAzimuth = moonPosition.azimuth;
  return {
    stars,
    moon: {
      visible: moonAltitude > -2,
      x: 50 + (moonAzimuth / Math.PI) * 48,
      y: Math.max(8, Math.min(87, 89 - (moonAltitude / 90) * 80)),
      illumination: moonIllumination.fraction,
      phase: moonIllumination.phase,
      angle: degrees(moonIllumination.angle),
    },
    isRainy,
    isFoggy,
    starVisibility,
  };
};

export const getMoonPhaseInfo = (date) => {
  const { phase, fraction } = SunCalc.getMoonIllumination(date);
  let name = 'New Moon';
  if (phase >= .03 && phase < .22) name = 'Waxing Crescent';
  else if (phase >= .22 && phase < .28) name = 'First Quarter';
  else if (phase >= .28 && phase < .47) name = 'Waxing Gibbous';
  else if (phase >= .47 && phase < .53) name = 'Full Moon';
  else if (phase >= .53 && phase < .72) name = 'Waning Gibbous';
  else if (phase >= .72 && phase < .78) name = 'Last Quarter';
  else if (phase >= .78 && phase < .97) name = 'Waning Crescent';
  return { name, phase, illumination: fraction };
};
