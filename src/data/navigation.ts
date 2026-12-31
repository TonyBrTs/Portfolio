export interface NavItem {
  id: string;
  code: string;
  name: string;
  href: string;
}

export const SECTION_IDS = [
  'hero',
  'about',
  'arsenal',
  'works',
  'philosophy',
  'contact',
] as const;

export const NAV_LINKS: NavItem[] = [
  { id: 'hero', code: '01', name: 'Engineer', href: '#hero' },
  { id: 'about', code: '02', name: 'About', href: '#about' },
  { id: 'arsenal', code: '03', name: 'Arsenal', href: '#arsenal' },
  { id: 'works', code: '04', name: 'Works', href: '#works' },
  { id: 'philosophy', code: '05', name: 'Process', href: '#philosophy' },
  { id: 'contact', code: '06', name: 'Contact', href: '#contact' },
];

export const CONTACT_INFO = {
  name: 'Anthony Barrantes',
  fullName: 'Anthony Steven Barrantes Alfaro',
  location: 'San Pedro, Costa Rica',
  email: 'brts2461@gmail.com',
  githubUrl: 'https://github.com/TonyBrTs',
  githubHandle: 'TonyBrTs',
  linkedinUrl: 'https://www.linkedin.com/in/anthony-barrantes',
  linkedinHandle: 'anthony-barrantes',
  cvPath: '/CV_ANTHONY_BARRANTES.pdf',
} as const;
