import earthImg from '../assets/earth.jpg';
import type { MediaSource } from '../scripts/media';

export interface HomeSectionItem {
  id: string;
  label: string;
  hint: string;
  href: string;
  keywords: string;
}

export interface ProfileParagraph {
  lead?: string;
  text: string;
}

export interface ProfileData {
  paragraphs: readonly ProfileParagraph[];
  stack: readonly string[];
  image: {
    src?: MediaSource;
    alt: string;
  };
}

export interface ProjectGalleryItem {
  src?: MediaSource;
  alt: string;
  caption?: string;
}

export interface ProjectLinks {
  repo?: string;
  demo?: string;
}

export interface ProjectItem {
  slug: string;
  year: string;
  title: string;
  summary: string;
  tags: readonly string[];
  href?: string;
  role?: string;
  overview?: string;
  highlights?: readonly string[];
  links?: ProjectLinks;
  gallery?: readonly ProjectGalleryItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  desc: string;
  current?: boolean;
}

export const HOME_SECTIONS: readonly HomeSectionItem[] = [
  { id: 'inicio', label: 'Inicio', hint: 'Portada', href: '/', keywords: 'inicio portada hero home' },
  { id: 'perfil', label: 'Perfil', hint: 'Sobre mí', href: '/#perfil', keywords: 'perfil bio sobre mi stack' },
  { id: 'proyectos', label: 'Proyectos', hint: 'Trabajo', href: '/#proyectos', keywords: 'proyectos trabajo portfolio' },
  { id: 'experiencia', label: 'Experiencia', hint: 'Trayectoria', href: '/#experiencia', keywords: 'experiencia trabajo trayectoria' },
  { id: 'hablemos', label: 'Hablemos', hint: 'Contacto', href: '/#hablemos', keywords: 'hablemos contacto email' },
];

export const PROFILE: ProfileData = {
  paragraphs: [
    {
      lead: 'Lorem ipsum',
      text: 'dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt labore et dolore magna aliqua.',
    },
    {
      text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Aute irure dolor in reprehenderit voluptate velit esse cillum.',
    },
  ],
  stack: [
    'Lorem',
    'Ipsum',
    'Dolor',
    'Sit Amet',
    'Consectetur',
    'Adipiscing',
    'Elit',
    'Tempor',
  ],
  image: {
    src: earthImg,
    alt: 'Aponte Luis',
  },
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'proyecto-alpha',
    year: '2026',
    title: 'Proyecto Alpha',
    summary: 'Lorem ipsum dolor sit amet, elit sed do eiusmod tempor.',
    tags: ['Lorem', 'Ipsum', 'Dolor'],
    href: '/proyectos/proyecto-alpha',
    role: 'Lorem ipsum',
    overview:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    highlights: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
    ],
  },
  {
    slug: 'proyecto-beta',
    year: '2025',
    title: 'Proyecto Beta',
    summary: 'Consectetur adipiscing elit, ut enim ad minim veniam quis.',
    tags: ['Amet', 'Tempor', 'Labore'],
    href: '/proyectos/proyecto-beta',
    role: 'Dolor sit amet',
    overview:
      'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    highlights: [
      'Duis aute irure dolor in reprehenderit in voluptate velit.',
      'Excepteur sint occaecat cupidatat non proident sunt in culpa.',
      'Quis nostrud exercitation ullamco laboris nisi ut aliquip.',
    ],
  },
  {
    slug: 'proyecto-gamma',
    year: '2025',
    title: 'Proyecto Gamma',
    summary: 'Ut enim ad minim veniam, magna aliqua et dolore.',
    tags: ['Dolore', 'Magna', 'Aliqua'],
    href: '/proyectos/proyecto-gamma',
    role: 'Consectetur elit',
    overview:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    highlights: [
      'Magna aliqua ut enim ad minim veniam quis nostrud.',
      'Laboris nisi ut aliquip ex ea commodo consequat.',
      'Sunt in culpa qui officia deserunt mollit anim id est.',
    ],
  },
  {
    slug: 'proyecto-delta',
    year: '2024',
    title: 'Proyecto Delta',
    summary: 'Sed do eiusmod tempor, quis nostrud exercitation ullamco.',
    tags: ['Veniam', 'Nostrud', 'Ullamco'],
    href: '/proyectos/proyecto-delta',
    role: 'Tempor labore',
    overview:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    highlights: [
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur.',
      'Aut odit aut fugit sed quia consequuntur magni dolores.',
      'Neque porro quisquam est qui dolorem ipsum quia dolor.',
    ],
  },
];

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    period: '2024 — Actual',
    role: 'Lorem Ipsum Dolor',
    org: 'Consectetur Studio',
    desc: 'Lorem ipsum dolor sit amet, tempor incididunt labore et dolore magna.',
    current: true,
  },
  {
    period: '2022 — 2024',
    role: 'Sit Amet Adipiscing',
    org: 'Eiusmod Collective',
    desc: 'Ut enim ad minim veniam, laboris nisi aliquip ex ea commodo.',
  },
  {
    period: '2020 — 2022',
    role: 'Tempor Incididunt',
    org: 'Dolore Lab',
    desc: 'Quis nostrud exercitation ullamco, aute irure dolor in reprehenderit.',
  },
];
