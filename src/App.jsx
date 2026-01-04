import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./components/Hero";


function App() {

  return (
<ThemeProvider>
  <ParticlesBackground />
    <Hero />  

</ThemeProvider>

  );
}

export default App;
