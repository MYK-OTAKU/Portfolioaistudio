
export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  cv: string;
  social: {
    github: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
  };
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  category: string[];
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  examples: string[];
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 1 to 5
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  logo?: string;
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    period: string;
    details: string;
}

export interface ChatMessage {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}
