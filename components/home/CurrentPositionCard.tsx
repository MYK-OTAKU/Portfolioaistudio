
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { useData } from '../../hooks/useData';

const CurrentPositionCard: React.FC = () => {
  const { t } = useTranslation();
  const { experience } = useData();
  const currentJob = experience[0]; // Assuming the first is the most recent
  
  return (
    <section className="animate-slide-in-left">
        <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="text-light-accent dark:text-dark-accent"><Briefcase size={32} /></div>
                <div>
                    <p className="font-bold text-lg">{t(currentJob.role)}</p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">@ {t(currentJob.company)}</p>
                </div>
            </div>
            <Link to="/about" className="flex items-center gap-2 text-sm text-light-accent dark:text-dark-accent font-semibold hover:underline">
                {t('home.currentPosition.learnMore')} <ArrowRight size={16} />
            </Link>
        </div>
    </section>
  );
};

export default CurrentPositionCard;
