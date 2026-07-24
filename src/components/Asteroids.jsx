import React, { useEffect, useState } from 'react';
import '../styles/Asteroids.css'; // Importamos los estilos

const AsteroidsBackground = () => {
  const [asteroids, setAsteroids] = useState([]);

  useEffect(() => {
    
    const interval = setInterval(() => {
      const id = Date.now(); 
      const size = Math.random() * 30 + 10; 
      const top = Math.random() * 100; 
      const duration = Math.random() * 10 + 10; 

      const newAsteroid = { id, size, top, duration };

      setAsteroids((prev) => [...prev, newAsteroid]);

      setTimeout(() => {
        setAsteroids((prev) => prev.filter((a) => a.id !== id));
      }, duration * 1000);

    }, 3000); 

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="asteroids-container">
      {asteroids.map((ast) => (
        <div
          key={ast.id}
          className="asteroid"
          style={{
            top: `${ast.top}vh`,
            width: `${ast.size}px`,
            height: `${ast.size}px`,
            animationDuration: `${ast.duration}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L4 10L6 20L18 18L22 8L12 2Z" fill="#555" stroke="#333" strokeWidth="2"/>
            <circle cx="10" cy="14" r="2" fill="#333"/>
            <circle cx="16" cy="10" r="1.5" fill="#333"/>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default AsteroidsBackground;