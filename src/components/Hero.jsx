import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../styles/Hero.css";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import programador from "../assets/animations/programador.lottie";
import { motion } from "framer-motion";

export default function Hero({startAnimation}) {
  const { t } = useTranslation();
  const [dotLottie, setDotLottie] = useState(null);

  const dotLottieRefCallback = (dotLottieInstance) => {
    setDotLottie(dotLottieInstance);
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.5, 
        delayChildren: 0.8,   
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 }, 
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" } 
    }
  };

  useEffect(() => {
    if (!dotLottie) return;

    function onComplete() {
      const totalFrames = dotLottie.totalFrames;
      
      const framesToLoop = 30; 
      const startFrame = Math.max(0, totalFrames - framesToLoop);

      dotLottie.setMode("normal");
      dotLottie.setLoop(true);
      dotLottie.setSegment(startFrame, totalFrames);
      dotLottie.play();
    }

    dotLottie.addEventListener("complete", onComplete);

    return () => {
      dotLottie.removeEventListener("complete", onComplete);
    };
  }, [dotLottie]);
 
    useEffect(() => {
    if (dotLottie && startAnimation) {
      dotLottie.play();
    }
  }, [dotLottie, startAnimation]);
  
  return (

    <section className="hero" id="inicio">
      <div className="hero_content">
        
        <motion.div 
          className="hero_visual"
          initial={{ opacity: 0, y: 1000 }}
          animate={ startAnimation ? {opacity: 1, y:0} : {opacity: 0, y: 1000}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
         <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              duration: 6,         
              repeat: Infinity,    
              ease: "easeInOut",   
            }}
            style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
          >
             <DotLottieReact
               src={programador}
               loop={false}
               speed={0.8} 
               dotLottieRefCallback={dotLottieRefCallback}
             />
          </motion.div>
        </motion.div>

      
        <motion.div 
          className="hero_text_info"
          variants={containerVariants} 
          initial="hidden"             
          animate={startAnimation ? "visible" : "hidden"}           
        >
             
          <motion.h1 className="hero_title" variants={itemVariants}>
            {t("hero.name")}
          </motion.h1>

          <motion.h2 className="hero_subtitle" variants={itemVariants}>
            {t("hero.role")}
          </motion.h2>

          <motion.p className="hero_description" variants={itemVariants}>
            {t("hero.description")}
          </motion.p>
          </motion.div>
          </div>
        </section>
  );
}