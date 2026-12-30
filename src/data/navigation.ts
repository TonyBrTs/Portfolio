export interface NavItem {
  id: string;
  name: string;
  href: string;
}

export const SECTION_IDS = ['hero', 'about', 'skills', 'portfolio', 'contact'] as const;
export const DARK_SECTION_IDS = new Set<string>(['skills', 'contact']);

export const NAV_LINKS: NavItem[] = [
  { id: 'hero', name: 'Home', href: '#hero' },
  { id: 'about', name: 'About', href: '#about' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'portfolio', name: 'Portfolio', href: '#portfolio' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

export const CONTACT_INFO = {
  email: 'brts2461@gmail.com',
  githubUrl: 'https://github.com/TonyBrTs',
  githubHandle: 'TonyBrTs',
  linkedinUrl: 'https://www.linkedin.com/in/anthony-barrantes',
  linkedinHandle: 'anthony-barrantes',
  cvPath: '/CV_ANTHONY_BARRANTES.pdf',
} as const;
