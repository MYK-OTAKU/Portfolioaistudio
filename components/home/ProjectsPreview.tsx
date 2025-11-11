
import React from 'react';
import { useData } from '../../hooks/useData';
import { useTranslation } from '../../hooks/useTranslation';
import ProjectCard from '../projects/ProjectCard';
import Button from '../common/Button';

const ProjectsPreview: React.FC = () => {
  const { t } = useTranslation();
  const { projects } = useData();
  const recentProjects = projects.slice(0, 3);

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-8">{t('home.projects.title')}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {recentProjects.map((project, index) => (
            <div key={project.id} className="animate-slide-up" style={{ animationDelay: `${index * 150}ms` }}>
                <ProjectCard project={project} />
            </div>
        ))}
      </div>
      <Button to="/projects" variant="primary">{t('home.projects.viewAll')}</Button>
    </section>
  );
};

export default ProjectsPreview;
