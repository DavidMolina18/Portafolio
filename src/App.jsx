import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./components/Hero";
import SpaceNavBar from "./components/SpaceNavBar";
import AboutMe from "./components/AboutMe";

function App() {

  return (
<ThemeProvider>
  <ParticlesBackground />
    <SpaceNavBar /> 
     
    <div id = 'home'>
  <Hero />  
    </div>

    <div id = 'about'>
      <AboutMe />
    </div>
  

</ThemeProvider>

  );
}

export default App;
