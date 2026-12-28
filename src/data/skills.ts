import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Business websites',
    description: 'Custom themes and content editors that let teams manage their own pages.',
    skills: ['WordPress', 'Webflow', 'Sanity'],
  },
  {
    title: 'Online stores',
    description: 'Storefronts, product pages and checkout features for online retailers.',
    skills: ['Shopify', 'Liquid', 'WooCommerce'],
  },
  {
    title: 'Web applications',
    description: 'Registration systems, custom plugins and connections between business tools.',
    skills: ['PHP', 'TypeScript', 'Vue.js', 'MySQL'],
  },
  {
    title: 'Testing & delivery',
    description: 'Automated checks for important tasks such as signing in and completing a purchase.',
    skills: ['Playwright', 'GitHub Actions', 'Jenkins'],
  },
];
