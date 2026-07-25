import React, { useState } from 'react';
import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./components/Hero";
import SpaceNavBar from "./components/SpaceNavBar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AsteroidsBackground from "./components/Asteroids";
import IntroScreen from "./components/IntroScreen";
import SplashCursor from './components/SplashCursor';

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  

  return (
<ThemeProvider>

  <ParticlesBackground />
  <IntroScreen onComplete={() => setIntroFinished(true)} />
  <AsteroidsBackground />
  <SplashCursor />
    <SpaceNavBar /> 
     
    <div id = 'home'>
  <Hero startAnimation={introFinished}/>  
    </div>

    <div id = 'about'>
      <AboutMe />
    </div>
  
      <div id = 'projects'>
      <Projects />
    </div>

    <div id = 'tech'>
      <Technologies />
    </div>

    <div id = 'contact'>
      <Contact />
    </div>

    <Footer />
</ThemeProvider>

  );
}

export default App;
