
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Profile, Project, Service, SkillCategory, Experience, Education } from '../types';

export interface DataContextType {
  profile: Profile;
  projects: Project[];
  services: Service[];
  skills: { main: SkillCategory; others: SkillCategory };
  experience: Experience[];
  education: Education[];
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [data, setData] = useState<DataContextType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, projectsRes, servicesRes, skillsRes, experienceRes, educationRes] = await Promise.all([
          fetch('/data/profile.json'),
          fetch('/data/projects.json'),
          fetch('/data/services.json'),
          fetch('/data/skills.json'),
          fetch('/data/experience.json'),
          fetch('/data/education.json'),
        ]);

        if (!profileRes.ok || !projectsRes.ok || !servicesRes.ok || !skillsRes.ok || !experienceRes.ok || !educationRes.ok) {
            throw new Error('Network response was not ok for one or more data files.');
        }

        const profile = await profileRes.json();
        const projects = await projectsRes.json();
        const services = await servicesRes.json();
        const skills = await skillsRes.json();
        const experience = await experienceRes.json();
        const education = await educationRes.json();

        setData({ profile, projects, services, skills, experience, education });
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        setError("Could not load portfolio data. Please try again later.");
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }
  
  if (!data) {
    return <div className="flex justify-center items-center h-screen text-light-text-primary dark:text-dark-text-primary">Loading Portfolio...</div>;
  }

  return (
    <DataContext.Provider value={data}>
      {children}
    </DataContext.Provider>
  );
};
