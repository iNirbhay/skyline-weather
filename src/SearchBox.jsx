import { useState } from 'react';
import { motion } from 'framer-motion';
import CircularProgress from '@mui/material/CircularProgress';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import SentimentDissatisfiedRoundedIcon from '@mui/icons-material/SentimentDissatisfiedRounded';
import { getWeatherByCity } from './weatherApi';
import './SearchBox.css';

export default function SearchBox({ updateInfo, loading, setLoading }) {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cityName = city.trim();
    if (!cityName || loading) return;
    setError('');
    setLoading(true);
    try {
      updateInfo(await getWeatherByCity(cityName));
      setCity('');
    } catch {
      setCity('');
      setError('We couldn’t find that location. Check the spelling and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="search-section" aria-label="Search weather by city">
      <form className="weather-search" onSubmit={handleSubmit} noValidate>
        <SearchRoundedIcon aria-hidden="true" />
        <label className="sr-only" htmlFor="city">City name</label>
        <input id="city" type="search" placeholder="Search a city" value={city} onChange={(event) => setCity(event.target.value)} autoComplete="off" />
        <motion.button type="submit" aria-label="Search weather" disabled={loading} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
          {loading ? <CircularProgress size={20} color="inherit" /> : <>Search <span aria-hidden="true">→</span></>}
        </motion.button>
      </form>
      {error && <motion.div className="search-error" role="alert" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}><SentimentDissatisfiedRoundedIcon />{error}</motion.div>}
    </section>
  );
}
