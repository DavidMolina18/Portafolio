
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink, Github } from 'lucide-react';
import '../styles/Projects.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.3 } 
  }
};

const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Projects = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const projectsData = [
    {
      id: 1,
      titleKey: 'projects.p1.title',
      descKey: 'projects.p1.description',
      image: '/mockup-pinkuino.png', 
      tech: ['React', 'Supabase', 'SQL'], 
      liveUrl: 'https://pinkuino.netlify.app/',
      codeUrl: 'https://github.com/DavidMolina18/Pinkuino.git',
    },
    {
      id: 2,
      titleKey: 'projects.p2.title',
      descKey: 'projects.p2.description',
      image: '/mockup-burger.png', 
      tech: ['React', 'Framer Motion'],
      liveUrl: 'https://burguer-hot-dogs-menu.netlify.app/',
      codeUrl: 'https://github.com/DavidMolina18/BurgerHotDogs.git',
    }
  ];
  return (
    <section id="projects" className="projects-section">
      
      <motion.h2 
        className="projects-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        {t('projects.title')}
      </motion.h2>

      <motion.div 
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projectsData.map((project) => (
          <motion.article 
            key={project.id} 
            className={`project-card ${isDark ? 'dark' : 'light'}`}
            variants={cardVariants}
          >
            {/* Imagen */}
            <div className="project-img-wrapper">
              <img 
                src={project.image} 
                alt={t(project.titleKey)} 
                className="project-img"
                
              />
            </div>

            <div className="project-info">
              <h3 className="project-name">{t(project.titleKey)}</h3>
              
              <div className="tech-tags">
                {project.tech.map((techItem, index) => (
                  <span key={index} className="tech-tag">
                    {techItem}
                  </span>
                ))}
              </div>

              <p className="project-desc">{t(project.descKey)}</p>

              <div className="project-links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink size={16} />
                    {t('projects.demo')}
                  </a>
                )}
                
                {project.codeUrl && (
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                    <Github size={16} />
                    {t('projects.code')}
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

    </section>
  );
};

export default Projects;