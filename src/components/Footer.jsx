import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import '../styles/Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  // Obtiene el año actual automáticamente
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`site-footer ${isDark ? 'dark' : 'light'}`}>
      <div className="footer-content">
        <p>
          &copy; {currentYear} {t('footer.madeWith')} {t('footer.by')} <strong>David Molina</strong> <span className="rocket">🚀</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;