import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import '../styles/SpaceNavbar.css';


const SpaceNavbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme(); 
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isDark = theme === 'dark';
  const themeClass = isDark ? 'dark' : 'light'; 

  const handleScroll = (id) => {
    setIsMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {

        const y = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <div className="navbar-container">
      <motion.nav
        
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: 0, 
          opacity: 1,
          y: [0, -8, 0] 
        }}
        transition={{
          opacity: { duration: 0.8 },
          y: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
        }}
      
        className={`space-navbar ${themeClass}`}
      >
       
        <button onClick={() => handleScroll('home')} className="nav-logo">
          {t('nav.home')}
        </button>

        <ul className='nav-links'>
          <li><button onClick={() => handleScroll('about')} className="nav-item-btn">{t('nav.about')}</button></li>
          <li><button onClick={() => handleScroll('projects')} className="nav-item-btn">{t('nav.projects')}</button></li>
          <li><button onClick={() => handleScroll('tech')} className="nav-item-btn">{t('nav.tech')}</button></li>
          <li><button onClick={() => handleScroll('contact')} className="nav-item-btn">{t('nav.contact')}</button></li>
        </ul>
      
       
        
        <div className="divider"></div>

      
        <div className="nav-controls">
          
          
          <div className="lang-wrapper">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="icon-btn"
              title="Cambiar idioma"
            >
              <Globe size={18} />
              <span style={{ marginLeft: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {i18n.language.toUpperCase()}
              </span>
            </button>

   
            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`lang-dropdown ${themeClass}`}
                >
                  <button
                    onClick={() => changeLanguage('es')}
                    className={`lang-option ${i18n.language === 'es' ? 'active' : ''}`}
                  >
                    ES
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`lang-option ${i18n.language === 'en' ? 'active' : ''}`}
                  >
                    EN
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

       
          <button onClick={toggleTheme} className="icon-btn" title="Cambiar tema">
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 180 : 0 }}
              transition={{ duration: 0.5 }}
            >
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </motion.div>
          </button>
          

          <button 
            className="icon-btn mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </motion.nav>

      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`mobile-menu ${themeClass}`}
          >
           <button 
              onClick={() => handleScroll('home')} 
              className="mobile-link"
            >
              {t('nav.home')}
            </button>

            <button 
              onClick={() => handleScroll('about')} 
              className="mobile-link"
            >
              {t('nav.about')}
            </button>

            <button 
              onClick={() => handleScroll('projects')} 
              className="mobile-link"
            >
              {t('nav.projects')}
            </button>

            <button 
              onClick={() => handleScroll('tech')} 
              className="mobile-link"
            >
              {t('nav.tech')}
            </button>

            <button 
              onClick={() => handleScroll('contact')} 
              className="mobile-link"
            >
              {t('nav.contact')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SpaceNavbar;