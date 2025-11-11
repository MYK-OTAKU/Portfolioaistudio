
import React from 'react';
import { useData } from '../../hooks/useData';
import { useTranslation } from '../../hooks/useTranslation';
import Button from '../common/Button';
import { Service } from '../../types';

const ServiceCard: React.FC<{ service: Service, delay: number }> = ({ service, delay }) => {
    const { t } = useTranslation();

    const getIcon = (icon: string) => {
        switch(icon) {
            case 'web': return <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"/></svg>;
            case 'mobile': return <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>;
            case 'custom': return <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
            default: return null;
        }
    }
    
    return (
        <div 
          className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-8 rounded-lg text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 animate-fade-in"
          style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex justify-center text-light-accent dark:text-dark-accent mb-4">
                {getIcon(service.icon)}
            </div>
            <h3 className="text-xl font-bold mb-2">{t(service.title)}</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">{t(service.shortDescription)}</p>
        </div>
    );
};

const ServicesPreview: React.FC = () => {
    const { t } = useTranslation();
    const { services } = useData();
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-8">{t('home.services.title')}</h2>
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} delay={index * 150} />
        ))}
      </div>
      <Button to="/services" variant="primary">{t('home.services.discoverAll')}</Button>
    </section>
  );
};

export default ServicesPreview;
