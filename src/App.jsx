import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./components/Hero";
import SpaceNavBar from "./components/SpaceNavBar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import AsteroidsBackground from "./components/Asteroids";

function App() {

  return (
<ThemeProvider>
  <CustomCursor />
  <ParticlesBackground />
  <AsteroidsBackground />
    <SpaceNavBar /> 
     
    <div id = 'home'>
  <Hero />  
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
