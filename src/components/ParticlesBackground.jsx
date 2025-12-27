import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "../context/ThemeContext";

export default function ParticlesBackground() {
  const { theme } = useTheme(); 
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        background: {
          
          color: {
            value: theme === "dark" ? "#020617" : "#ffffff",
          },
        },
        particles: {
          number: {
            value: 150,
            density: { enable: true, area: 800 },
          },
          color: {
            
            value: theme === "dark" ? "#ffffff" : "#64748b",
          },
          shape: { type: "circle" },
          opacity: { value: 1 },
          size: { value: 2 },
          move: {
            enable: true,
            speed: 0.3,
          },
        },
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    />
  );
}
