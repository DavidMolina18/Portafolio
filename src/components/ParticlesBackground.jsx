import { useEffect, useState, useMemo, memo } from "react"; 
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 

const ParticlesBackground = () => {
  

  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  
  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false, 
        zIndex: -1,
      },
      background: {
        color: {
          value: "transparent", 
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            //mode: "grab",
            parallax: { enable: true, force: 60, smooth: 10 },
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
          value: ["#ffffff", "#60a5fa", "#a78bfa", "#f472b6", "#facc15"],
        },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.1, max: 1 },
          animation: { enable: true, speed: 0.5, sync: false },
        },
        size: { value: { min: 1, max: 2.5 } },
        move: {
          enable: true,
          speed: 0.2,
          direction: "none",
          random: true,
        },
      },
      detectRetina: true,
    }),
    [] 
  );

  if (!init) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -10 }}>
      <Particles
        id="tsparticles"
        options={options} 
      />
    </div>
  );
};

export default memo(ParticlesBackground);