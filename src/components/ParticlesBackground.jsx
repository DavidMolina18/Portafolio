import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { loadEmittersPlugin } from "@tsparticles/plugin-emitters";
import { useTheme } from "../context/ThemeContext";

export default function ParticlesBackground() {
  const { theme } = useTheme();
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadEmittersPlugin(engine);
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
  <div
    className="fixed inset-0 z-0 pointer-events-none"
  >
    <Particles
      id="tsparticles"
      key="space-particles"
      options={{

        fullScreen: {
          enable: true,
          zIndex: -10,
        },
        background: {
          color: {
            value: theme === "dark" ? "#020617" : "#ffffff",
          },
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: {
              enable: true,
              mode: [],
              parallax: {
                enable: true,
                force: 60,
                smooth: 10,
              },
            },
            resize: true,
          },
        },
        particles: {
          number: {
            value: 180,
            density: { enable: true, area: 800 },
          },
          color: {
            value: [
              "#ffffff",
              "#60a5fa",
              "#a78bfa",
              "#f472b6",
              "#facc15",
            ],
          },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.1, max: 1 },
            animation: {
              enable: true,
              speed: 0.5,
              sync: false,
            },
          },
          size: { value: { min: 1, max: 2.5 } },
          move: {
            enable: true,
            speed: 0.2,
            direction: "none",
            random: true,
          },
        },
      }}
    />
  </div>
);

}