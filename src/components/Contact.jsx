
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import emailjs from '@emailjs/browser';
import { Send, Mail, MapPin, Rocket } from 'lucide-react';
import Planeta3D from './Planeta3D';
import '../styles/Contact.css';

const Contact = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.sendForm(
      'service_ekias2r', 
      'template_o5nj0oj', 
      form.current, 
      'BVpCy_uhv1GaP2vDc'
    )
    .then((result) => {
        console.log(result.text);
        alert("¡Mensaje enviado con éxito! Me pondré en contacto pronto.");
        form.current.reset(); 
        setIsSending(false);
    }, (error) => {
        console.log(error.text);
        alert("Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.");
        setIsSending(false);
    });
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 } 
    }
  };

  const itemLeft = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const itemRight = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="contact-section">
      
      <motion.div 
        className="contact-header"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <p className="contact-subtitle">{t('contact.subtitle')}</p>
        <h2 className="contact-title">{t('contact.title')}</h2>
      </motion.div>

      <motion.div 
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        
        <motion.div variants={itemLeft} className="contact-info-panel">
          <p className="contact-info-text">
            {t('contact.infoText')}
          </p>

          <div className="contact-chip">
            <Mail className="chip-icon" size={24} />
            <span>davidmolinaurrego2@gmail.com</span> 
          </div>

          <div className="contact-chip">
            <MapPin className="chip-icon" size={24} />
            <span>{t('contact.location')}</span>
          </div>

         <div className="contact-3d-wrapper" style={{ marginTop: '2rem' }}>
             <Planeta3D />
          </div>
        </motion.div>


        
        <motion.div variants={itemRight} className="contact-form-wrapper">
         <form 
            ref={form} 
            className={`space-form ${isDark ? 'dark' : 'light'}`}
            onSubmit={sendEmail}
          >
            <div className="form-group">
              <label htmlFor="user_name" className="form-label">{t('contact.name')}</label>
              <input 
                type="text" 
                name="user_name" 
                id="user_name" 
                className="form-input" 
                placeholder={t('contact.namePlaceholder')} 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="user_email" className="form-label">{t('contact.email')}</label>
              <input 
                type="email" 
                name="user_email" 
                id="user_email" 
                className="form-input" 
                placeholder={t('contact.emailPlaceholder')} 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">{t('contact.message')}</label>
              <textarea 
                name="message" 
                id="message" 
                className="form-input" 
                placeholder={t('contact.messagePlaceholder')} 
                required 
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={isSending}>
              <Rocket size={20} />
              {isSending ? "Enviando..." : t('contact.send')}
            </button>
          </form>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Contact;