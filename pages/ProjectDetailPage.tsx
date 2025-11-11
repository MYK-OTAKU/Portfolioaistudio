
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Project } from '../types';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { projects } = useData();

  const projectIndex = projects.findIndex(p => p.slug === slug);
  const project: Project | undefined = projects[projectIndex];

  if (!project) {
    return <div className="text-center py-20">Project not found. <Link to="/projects" className="text-light-accent dark:text-dark-accent">Go back to projects</Link></div>;
  }
    
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="animate-fade-in">
      <button onClick={() => navigate('/projects')} className="flex items-center gap-2 mb-8 text-light-accent dark:text-dark-accent">
          <ChevronLeft size={20} /> {t('projectDetail.back')}
      </button>
      <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg shadow-xl overflow-hidden">
        <img src={project.image} alt={t(project.title)} className="w-full h-64 md:h-96 object-cover" />
        <div className="p-8 md:p-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map(tech => (
              <span key={tech} className="bg-light-accent/20 dark:bg-dark-accent/20 text-light-accent dark:text-dark-accent px-3 py-1 rounded-full text-sm font-medium">{tech}</span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t(project.title)}</h1>
          <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mb-8">{t(project.longDescription)}</p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">{t('projectDetail.features')}</h2>
              <ul className="list-disc list-inside space-y-2">
                {project.features.map((feature, i) => (
                  <li key={i}>{t(feature)}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">{t('projectDetail.technologies')}</h2>
              <ul className="list-disc list-inside space-y-2">
                {project.technologies.map(tech => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-light-accent text-white font-semibold rounded-lg shadow-md hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover transition-transform transform hover:scale-105">
                <ExternalLink size={20} /> {t('projectDetail.liveDemo')}
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg shadow-md hover:bg-gray-800 transition-transform transform hover:scale-105">
                <Github size={20} /> {t('projectDetail.viewCode')}
              </a>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-12">
        {prevProject ? (
          <Link to={`/projects/${prevProject.slug}`} className="flex items-center gap-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-accent dark:hover:text-dark-accent">
            <ChevronLeft size={20} />
            <div>
              <p className="text-sm">{t('projectDetail.previous')}</p>
              <p className="font-semibold">{t(prevProject.title)}</p>
            </div>
          </Link>
        ) : <div />}
        {nextProject ? (
          <Link to={`/projects/${nextProject.slug}`} className="flex items-center gap-2 text-right text-light-text-secondary dark:text-dark-text-secondary hover:text-light-accent dark:hover:text-dark-accent">
            <div>
              <p className="text-sm">{t('projectDetail.next')}</p>
              <p className="font-semibold">{t(nextProject.title)}</p>
            </div>
            <ChevronRight size={20} />
          </Link>
        ) : <div />}
      </div>

    </div>
  );
};

export default ProjectDetailPage;
