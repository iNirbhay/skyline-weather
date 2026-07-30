import { motion } from 'framer-motion';

export default function MetricTile({ icon, label, value, detail }) {
  return (
    <motion.div className="metric-tile" whileHover={{ y: -4, scale: 1.02 }} transition={{ type: 'spring', stiffness: 320, damping: 20 }}>
      <span className="metric-tile__icon" aria-hidden="true">{icon}</span>
      <div>
        <p className="metric-tile__label">{label}</p>
        <p className="metric-tile__value">{value}</p>
        {detail && <p className="metric-tile__detail">{detail}</p>}
      </div>
    </motion.div>
  );
}
