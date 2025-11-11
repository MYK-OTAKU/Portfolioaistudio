

import React, { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import ProjectCard from '../components/projects/ProjectCard';
import { useTranslation } from '../hooks/useTranslation';

const ProjectsPage: React.FC = () => {
  const { t } = useTranslation();
  const { projects } = useData();
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filters = useMemo(() => {
    const allCategories = projects.flatMap(p => p.category);
    return ['All', ...new Set<string>(allCategories)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter(p => p.category.includes(activeFilter));
  }, [activeFilter, projects]);
  
  const FilterButton: React.FC<{filter: string}> = ({ filter }) => {
    const isActive = filter === activeFilter;
    return (
      <button
        onClick={() => setActiveFilter(filter)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          isActive
            ? 'bg-light-accent text-white dark:bg-dark-accent'
            : 'bg-light-bg-secondary text-light-text-secondary hover:bg-light-accent/20 dark:bg-dark-bg-secondary dark:text-dark-text-secondary dark:hover:bg-dark-accent/20'
        }`}
      >
        {filter}
      </button>
    );
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">{t('projects.title')}</h1>
      <p className="text-lg text-center text-light-text-secondary dark:text-dark-text-secondary mb-8">{t('projects.subtitle')}</p>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {filters.map(filter => <FilterButton key={filter} filter={filter} />)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
