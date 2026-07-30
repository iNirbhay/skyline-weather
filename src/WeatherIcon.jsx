import { motion } from 'framer-motion';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import ThunderstormRoundedIcon from '@mui/icons-material/ThunderstormRounded';
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';

const iconMap = {
  sunny: WbSunnyRoundedIcon,
  clouds: CloudRoundedIcon,
  rain: WaterDropRoundedIcon,
  thunder: ThunderstormRoundedIcon,
  snow: AcUnitRoundedIcon,
  night: DarkModeRoundedIcon,
};

export default function WeatherIcon({ kind, size = 'medium', label }) {
  const Icon = iconMap[kind] ?? CloudRoundedIcon;
  return (
    <motion.span
      className={`weather-icon weather-icon--${size}`}
      aria-label={label}
      role="img"
      animate={{ y: [0, -4, 0], rotate: kind === 'sunny' ? [0, 5, 0] : 0 }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Icon fontSize="inherit" />
    </motion.span>
  );
}
