export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  role: string;
  tech: string[];
  image?: string;
  nextSteps?: string;
  sourceUrl?: string;
  demoUrl?: string;
}

export interface ResumeItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  category: 'education' | 'certification' | 'training';
  period?: string;
  verificationUrl?: string;
}

export interface Skill {
  name: string;
  description: string;
  category: 'specialty' | 'additional';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  value: string;
}

export interface CommunityExperience {
  id: string;
  name: string;
  role: string;
  description: string;
  mediaPlaceholder?: string;
}
