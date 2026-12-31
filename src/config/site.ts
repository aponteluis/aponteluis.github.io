export type SocialIcon = 'github' | 'linkedin' | 'facebook' | 'mail';

export interface SocialItem {
  icon: SocialIcon;
  label: string;
  href: string;
}

export interface AvailabilityConfig {
  active: boolean;
  label: string;
  location?: string;
  coords?: readonly [number, number];
  timeZone?: string;
}

export const AVAILABILITY: AvailabilityConfig = {
  active: true,
  label: 'Disponible',
  location: 'Mexicali, B.C.',
  coords: [-115.45, 32.62],
  timeZone: 'America/Tijuana',
};

export const SITE = {
  title: 'apo',
  brand: 'Aponte Luis',
  description: 'Portafolio de Aponte Luis',
  email: 'aponte.lo@outlook.com',
  ogImage: '/og.png',
  cvUrl: '',
  socials: [
    { icon: 'github', label: 'GitHub', href: 'https://github.com/aponteluis' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/aponted' },
    { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/aponte.lo' },
    { icon: 'mail', label: 'Email', href: 'mailto:aponte.lo@outlook.com' },
  ] satisfies SocialItem[],
};