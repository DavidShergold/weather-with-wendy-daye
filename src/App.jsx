
import { useRef, useEffect, useState } from 'react';

import './App.css';
import wendyImg from './assets/wendy-pic.png';
import mapImg from './assets/map-pic.jpg';

function App() {
  const [forecast, setForecast] = useState(null);
  const [pointerPos, setPointerPos] = useState({ x: 300, y: 200 });
  const tvRef = useRef(null);


  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!tvRef.current) return;
      const rect = tvRef.current.getBoundingClientRect();
      setPointerPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };
    const handleMapClick = (e) => {
      if (!tvRef.current) return;
      const rect = tvRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - 40; // screen offset
      const y = e.clientY - rect.top - 40;
      // Map image is 620x400, world map projection
      const lon = ((x / 620) * 360) - 180;
      const lat = 90 - ((y / 400) * 180);
      setSelectedCoords({ lat: lat.toFixed(2), lon: lon.toFixed(2) });
    };
    tvRef.current && tvRef.current.addEventListener('mousemove', handleMouseMove);
    tvRef.current && tvRef.current.addEventListener('click', handleMapClick);
    return () => {
      tvRef.current && tvRef.current.removeEventListener('mousemove', handleMouseMove);
      tvRef.current && tvRef.current.removeEventListener('click', handleMapClick);
    };
  }, []);

  const [selectedCoords, setSelectedCoords] = useState(null);

  return (
    <div className="tv-set" ref={tvRef}>
      <div className="screen">
        <div className="screen-content">
          <img
            src={mapImg}
            alt="World Map"
            className="map-bg"
          />
          <div className="wendy-container">
            <img
              src={wendyImg}
              alt="Wendy Daye"
              className="wendy-img"
            />
            {/* Pointer stick */}
            <div
              className="pointer-stick"
              style={{ left: pointerPos.x, top: pointerPos.y }}
            />
          </div>
          {/* Weather info panel */}
          {selectedCoords && (
            <div className="weather-panel">
              <h2>Wendy says:</h2>
              <p>
                Location: <b>{selectedCoords.lat}°N, {selectedCoords.lon}°E</b>
              </p>
              {forecast ? (
                forecast.error ? (
                  <p>{forecast.error}</p>
                ) : (
                  <div>
                    <h3>Next 48 Hours:</h3>
                    <ul style={{ maxHeight: '180px', overflowY: 'auto', textAlign: 'left' }}>
                      {forecast.time && forecast.time.map((t, i) => (
                        <li key={t}>
                          <b>{t.replace('T', ' ')}</b>: {forecast.temperature_2m[i]}°C, Precip: {forecast.precipitation[i]}mm
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              ) : (
                <p>Loading forecast...</p>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="tv-frame">
        <div className="tv-knob left" />
        <div className="tv-knob right" />
        <div className="tv-label">Weather with Wendy Daye</div>
      </div>
    </div>
  );
}

export default App;
