
import React from 'react';
import { useData } from '../../hooks/useData';
import { useTranslation } from '../../hooks/useTranslation';
import Button from '../common/Button';

const HeroSection: React.FC = () => {
    const { t } = useTranslation();
    const { profile } = useData();
  return (
    <section className="text-center py-16 md:py-24">
      <div className="animate-fade-in">
        <img
          src="https://picsum.photos/seed/avatar/200"
          alt={profile.name}
          className="w-36 h-36 md:w-48 md:h-48 mx-auto rounded-full object-cover border-4 border-light-accent dark:border-dark-accent shadow-lg mb-6 transform hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2 animate-fade-in" style={{animationDelay: '200ms'}}>
        {profile.name}
      </h1>
      <p className="text-xl md:text-2xl text-light-accent dark:text-dark-accent font-medium mb-8 animate-fade-in" style={{animationDelay: '400ms'}}>
        {t(profile.title)}
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-in" style={{animationDelay: '600ms'}}>
        <Button to="/contact" variant="primary">{t('home.hero.contact')}</Button>
        <Button to="/services" variant="outline">{t('home.hero.services')}</Button>
      </div>
    </section>
  );
};

export default HeroSection;
