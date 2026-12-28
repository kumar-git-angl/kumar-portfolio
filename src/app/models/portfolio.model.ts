export interface Metric {
  value: string;
  label: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; highlight?: boolean }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  project: string;
  achievements: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  liveUrl: string;
  techStack: string[];
}

export interface NavItem {
  id: string;
  label: string;
}
