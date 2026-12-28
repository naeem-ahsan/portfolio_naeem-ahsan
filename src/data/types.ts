export interface Profile {
  name: string;
  shortName: string;
  professionalTitle: string;
  freelanceTitle: string;
  location: string;
  email: string;
  phone: string;
  availability?: string;
  cvUrl: string;
  portrait: string;
  biography: string;
  yearsExperience: string;
  primaryFocus: string;
  workingStyle: string;
}

export interface NavigationItem {
  id: ChapterId;
  numeral: string;
  label: string;
  shortLabel: string;
}

export type ChapterId = 'home' | 'services' | 'work' | 'process' | 'about' | 'faq' | 'contact';

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
  placeholder: boolean;
}

export interface ExperienceItem {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  current: boolean;
  order: number;
  placeholder: boolean;
}

export interface EducationItem {
  qualification: string;
  institution: string;
  startYear: string;
  endYear: string;
  location: string;
  detail?: string;
  order: number;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}
