import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  return (
    <ThemeProvider>
      <ParticlesBackground />

      <main className="relative z-10 min-h-screen">
        {/* Tu contenido aquí */}
      </main>
    </ThemeProvider>
  );
}

export default App;
