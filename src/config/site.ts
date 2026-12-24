export type SocialIcon = 'github' | 'linkedin' | 'facebook' | 'x' | 'mail';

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
  title: '#',
  brand: '#',
  description: '#',
  nav: [
    { label: '#', href: '/' },
  ] satisfies NavItem[],
  socials: [
    { icon: 'github', label: 'GitHub', href: '#' },
    { icon: 'linkedin', label: 'LinkedIn', href: '#' },
    { icon: 'facebook', label: 'Facebook', href: '#' },
    { icon: 'x', label: 'X', href: '#' },
    { icon: 'mail', label: 'Email', href: '#' },
  ] satisfies SocialItem[],
};
