export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  tech: string[];
  client?: string;
  date?: string;
  demoUrl?: string;
  sourceUrl?: string;
}

export interface ResumeItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  category: 'education' | 'experience';
}

export interface Skill {
  name: string;
  level: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Map to Lucide icon dynamically
}
