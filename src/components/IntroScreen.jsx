import React, { useState, useEffect } from 'react';
import '../styles/IntroScreen.css';

const IntroScreen = ({onComplete}) => {
  
  const [isFading, setIsFading] = useState(false);
  
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    
    const slideTimer = setTimeout(() => {
      setIsFading(true);
    }, 2500);

    
    
    const removeTimer = setTimeout(() => {
      setIsHidden(true);
      onComplete();
    }, 3500);

    
    return () => {
      clearTimeout(slideTimer);
      clearTimeout(removeTimer);
    };
  }, []);
  if (isHidden) return null;

  return ( 
    <div className={`intro-container ${isFading ? 'slide-up' : ''}`}>
      <h1 className="intro-text">Bienvenido a mi portafolio web</h1>
      <div className="moon"></div>
    </div>
  );
};

export default IntroScreen;