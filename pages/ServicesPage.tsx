
import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Service } from '../types';
import { useTranslation } from '../hooks/useTranslation';
import { ArrowRight, CheckCircle, Code, Lightbulb, Rocket, Users } from 'lucide-react';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const { t } = useTranslation();
    const getIcon = (icon: string) => {
        switch(icon) {
            case 'web': return <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"/></svg>;
            case 'mobile': return <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>;
            case 'custom': return <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
            default: return null;
        }
    }
    return (
        <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-8 rounded-lg shadow-lg">
            <div className="text-light-accent dark:text-dark-accent mb-4">{getIcon(service.icon)}</div>
            <h3 className="text-2xl font-bold mb-3">{t(service.title)}</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">{t(service.longDescription)}</p>
            <div className="flex flex-wrap gap-2">
                {service.technologies.map(tech => (
                     <span key={tech} className="bg-light-accent/20 dark:bg-dark-accent/20 text-light-accent dark:text-dark-accent px-2 py-1 rounded-full text-xs font-medium">{tech}</span>
                ))}
            </div>
        </div>
    );
}

const MethodologyStep: React.FC<{icon: React.ReactNode, title: string, description: string}> = ({icon, title, description}) => {
    return (
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full flex items-center justify-center text-light-accent dark:text-dark-accent">
                {icon}
            </div>
            <div>
                <h4 className="text-xl font-bold">{title}</h4>
                <p className="text-light-text-secondary dark:text-dark-text-secondary">{description}</p>
            </div>
        </div>
    )
}

const ServicesPage: React.FC = () => {
  const { t } = useTranslation();
  const { services } = useData();
  
  const methodologySteps = [
      { icon: <Lightbulb />, title: t('services.methodology.step1.title'), description: t('services.methodology.step1.desc') },
      { icon: <Users />, title: t('services.methodology.step2.title'), description: t('services.methodology.step2.desc') },
      { icon: <Code />, title: t('services.methodology.step3.title'), description: t('services.methodology.step3.desc') },
      { icon: <Rocket />, title: t('services.methodology.step4.title'), description: t('services.methodology.step4.desc') },
  ];

  return (
    <div className="animate-fade-in space-y-24">
      {/* Intro Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('services.intro.title')}</h1>
        <p className="text-lg md:text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto">{t('services.intro.subtitle')}</p>
      </section>

      {/* Detailed Services */}
      <section>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map(service => <ServiceCard key={service.id} service={service} />)}
        </div>
      </section>

      {/* Methodology Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('services.methodology.title')}</h2>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-12 max-w-4xl mx-auto">
            {methodologySteps.map(step => <MethodologyStep key={step.title} {...step} />)}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center bg-light-bg-secondary dark:bg-dark-bg-secondary p-12 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('services.cta.title')}</h2>
        <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-light-accent text-white font-semibold rounded-lg shadow-md hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover transition-transform transform hover:scale-105">
          {t('services.cta.button')} <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
};

export default ServicesPage;
