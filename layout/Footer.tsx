
import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useData } from '../hooks/useData';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { profile } = useData();

  return (
    <footer className="bg-light-bg-secondary dark:bg-dark-bg-secondary py-6 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-light-text-secondary dark:text-dark-text-secondary">
        <div className="flex justify-center space-x-6 mb-4">
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-light-accent dark:hover:text-dark-accent transition-colors"><Github /></a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-light-accent dark:hover:text-dark-accent transition-colors"><Linkedin /></a>
          <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-light-accent dark:hover:text-dark-accent transition-colors"><Instagram /></a>
          <a href={`mailto:${profile.email}`} className="hover:text-light-accent dark:hover:text-dark-accent transition-colors"><Mail /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Mohamed Yehiya Koïta. {t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
