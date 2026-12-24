export type SocialIcon = 'github' | 'linkedin' | 'facebook' | 'mail';

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialItem {
  icon: SocialIcon;
  label: string;
  href: string;
}

export const SITE = {
  title: 'apo',
  brand: 'Bienvenido',
  description: 'Portafolio de Aponte Luis',
  nav: [
    // { label: 'Historia', href: '/historia' },
  ] as NavItem[],
  socials: [
    { icon: 'github', label: 'GitHub', href: 'https://github.com/aponteluis' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/aponted' },
    { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/aponte.lo' },
    { icon: 'mail', label: 'Email', href: 'mailto:aponte.lo@outlook.com' },
  ] satisfies SocialItem[],
};
