import type { NavigationItem } from './types';

export const navigation: NavigationItem[] = [
  { id: 'home', numeral: 'I', label: 'The Front Page', shortLabel: 'Home' },
  { id: 'services', numeral: 'II', label: 'The Services Directory', shortLabel: 'Services' },
  { id: 'work', numeral: 'III', label: 'Selected Work', shortLabel: 'Work' },
  { id: 'process', numeral: 'IV', label: 'From Brief to Launch', shortLabel: 'Process' },
  { id: 'about', numeral: 'V', label: 'From the Editor’s Desk', shortLabel: 'About' },
  { id: 'faq', numeral: 'VI', label: 'The Question Desk', shortLabel: 'FAQ' },
  { id: 'contact', numeral: 'VII', label: 'Final Edition', shortLabel: 'Contact' },
];
