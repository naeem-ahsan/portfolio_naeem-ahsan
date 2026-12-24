import type { Profile } from './types';

// Personal copy and unresolved links marked as placeholders must be reviewed before publication.
export const profile: Profile = {
  name: 'Naeem Ahsan',
  shortName: 'Naeem',
  professionalTitle: 'Web Application Developer',
  freelanceTitle: 'Independent Web Developer',
  location: 'Kuala Lumpur, Malaysia',
  email: 'naeem30kbw@gmail.com',
  phone: '+60167030375',
  availability: 'Available for freelance projects',
  cvUrl: '/resume/naeem-cv_2026.pdf',
  portrait: '/images/portrait/portrait-naeem.png',
  biography:
    'I’m Naeem Ahsan, a web developer based in Kuala Lumpur. At Valiram and Crave Asia, I’ve worked with design, content and QA teams on retail websites, online stores and regional campaigns. In my freelance work, I help businesses build sites their teams can manage and improve over time.',
  yearsExperience: '5+ years',
  primaryFocus: 'CMS, e-commerce and content-driven web applications',
  workingStyle: 'Maintainable systems, clear collaboration and pragmatic delivery',
};

export const placeholderChecklist = [
  'Portrait and portrait alt text',
  'Professional biography',
  'Years of experience',
  'Availability statement',
  'Project descriptions, outcomes, links and screenshots',
  'Canonical domain and Open Graph image',
] as const;
