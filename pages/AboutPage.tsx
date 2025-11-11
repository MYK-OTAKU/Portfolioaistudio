
import React from 'react';
import { useData } from '../hooks/useData';
import { useTranslation } from '../hooks/useTranslation';
import { Download, Star, Briefcase, GraduationCap } from 'lucide-react';

const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const { profile, experience, education, skills } = useData();

  return (
    <div className="animate-fade-in space-y-16">
      {/* Bio Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <img
          src="https://picsum.photos/seed/profile/200"
          alt={profile.name}
          className="w-48 h-48 rounded-full object-cover border-4 border-light-accent dark:border-dark-accent shadow-lg"
        />
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">{t('about.bio.title')}</h1>
          <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-6">{t(profile.bio)}</p>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-light-accent text-white font-semibold rounded-lg shadow-md hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover transition-transform transform hover:scale-105"
          >
            <Download size={20} />
            {t('about.bio.downloadCV')}
          </a>
        </div>
      </section>

      {/* Experience Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
          <Briefcase /> {t('about.experience.title')}
        </h2>
        <div className="relative border-l-2 border-light-accent dark:border-dark-accent ml-4 md:ml-0 md:before:absolute md:before:left-1/2 md:before:transform md:before:-translate-x-1/2 md:before:h-full md:before:w-0.5 md:before:bg-light-accent md:before:dark:bg-dark-accent">
          {experience.map((exp, index) => (
            <div key={exp.id} className={`mb-8 flex md:justify-between md:items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-5/12"></div>
              <div className="z-10 absolute left-4 top-1 transform -translate-x-1/2 md:static md:transform-none">
                <div className="w-8 h-8 bg-light-accent dark:bg-dark-accent rounded-full flex items-center justify-center text-white">
                  <Briefcase size={16} />
                </div>
              </div>
              <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-6 rounded-lg shadow-md ml-10 md:ml-0 md:w-5/12">
                <p className="text-sm font-semibold text-light-accent dark:text-dark-accent mb-1">{t(exp.period)}</p>
                <h3 className="text-xl font-bold">{t(exp.role)}</h3>
                <p className="text-md text-light-text-secondary dark:text-dark-text-secondary mb-2">{t(exp.company)}</p>
                <p className="text-sm">{t(exp.description)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
          <Star /> {t('about.skills.title')}
        </h2>
        <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-center">{t(skills.main.title)}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
                {skills.main.skills.map(skill => (
                    <div key={skill.name} className="flex flex-col items-center p-4 bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg">
                        <span className="text-lg font-medium">{skill.name}</span>
                        <div className="flex mt-2">
                            {Array.from({length: 5}).map((_, i) => (
                                <Star key={i} size={16} className={i < skill.level ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'} fill={i < skill.level ? 'currentColor' : 'none'}/>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
             <h3 className="text-xl font-semibold mt-8 mb-4 text-center">{t(skills.others.title)}</h3>
             <div className="flex flex-wrap justify-center gap-2">
                 {skills.others.skills.map(skill => (
                     <span key={skill.name} className="bg-light-accent/20 dark:bg-dark-accent/20 text-light-accent dark:text-dark-accent px-3 py-1 rounded-full text-sm">{skill.name}</span>
                 ))}
             </div>
        </div>
      </section>
      
      {/* Education Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
          <GraduationCap /> {t('about.education.title')}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {education.map(edu => (
            <div key={edu.id} className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-6 rounded-lg shadow-md">
              <p className="text-sm font-semibold text-light-accent dark:text-dark-accent mb-1">{t(edu.period)}</p>
              <h3 className="text-xl font-bold">{t(edu.degree)}</h3>
              <p className="text-md text-light-text-secondary dark:text-dark-text-secondary mb-2">{t(edu.institution)}</p>
              <p className="text-sm">{t(edu.details)}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
