export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  company: string;
  period: string;
  metrics: string[];
  description: string;
  details: string[];
  category: 'Communication' | 'Branding' | 'Sustainability' | 'Marketing';
  highlight: string;
  links?: ProjectLink[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  iconName: string;
}

export interface Certification {
  provider: string;
  name: string;
  year: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  impact: string;
}
