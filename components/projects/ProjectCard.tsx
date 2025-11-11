
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const {t} = useTranslation();
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg bg-light-bg-secondary dark:bg-dark-bg-secondary h-full flex flex-col">
      <img src={project.image} alt={t(project.title)} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold mb-2">{t(project.title)}</h3>
        <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-4 flex-grow">{t(project.shortDescription)}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map(tech => (
            <span key={tech} className="bg-light-accent/20 dark:bg-dark-accent/20 text-light-accent dark:text-dark-accent px-2 py-1 rounded-full text-xs font-medium">{tech}</span>
          ))}
        </div>
      </div>
       <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-center">
        <p className="text-white mb-4">{t(project.shortDescription)}</p>
        <Link to={`/projects/${project.slug}`} className="px-4 py-2 bg-light-accent text-white font-semibold rounded-lg hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover">
          {t('projects.card.viewDetails')}
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
