import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { User, Download } from 'lucide-react';
import '../styles/AboutMe.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 } 
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const AboutMe = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="about" className="about-section">
      
      <motion.div 
        className={`holo-card ${isDark ? 'dark' : 'light'}`}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ y: { duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" } }}
      >
        <div className="card-content">
          
    
          <div className="text-content" style={{ flex: 1 }}>
            
            
            <motion.h2 variants={itemVariants} className="about-title">
              {t('about.title')}
            </motion.h2>
            
            <motion.p variants={itemVariants} className="about-description">
              {t('about.description')}
            </motion.p>

            <motion.a 
              variants={itemVariants} 
              className="space-btn"
              style={{ display: 'inline-block', textDecoration: 'none' }} 
              href="/public/HojaDeVidaDavid.pdf" 
              download="HojaDeVidaDavid.pdf" 
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {t('about.button')} <Download size={18} />
              </span>
            </motion.a>
            </div>
          <motion.div variants={itemVariants} className="profile-wrapper"> 
            <div className={`profile-img ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={80} color={isDark ? "#a855f7" : "#475569"} />
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default AboutMe;