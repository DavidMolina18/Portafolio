import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./components/Hero";
import SpaceNavBar from "./components/SpaceNavBar";

function App() {

  return (
<ThemeProvider>
  <ParticlesBackground />
    <SpaceNavBar /> 
     
    <div id ='home'>
  <Hero />  
    </div>
  

</ThemeProvider>

  );
}

export default App;
