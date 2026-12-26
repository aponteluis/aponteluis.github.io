export interface ProfileParagraph {
  lead?: string;
  text: string;
}

export interface ProfileData {
  paragraphs: readonly ProfileParagraph[];
  stack: readonly string[];
  image: {
    src?: string;
    alt: string;
  };
}

export interface ProjectItem {
  year: string;
  title: string;
  summary: string;
  tags: readonly string[];
  href?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  desc: string;
  current?: boolean;
}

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
    src: '/earth.jpg',
    alt: 'Aponte Luis'
  },
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    year: '2026',
    title: 'Proyecto Alpha',
    summary: 'Lorem ipsum dolor sit amet, elit sed do eiusmod tempor.',
    tags: ['Lorem', 'Ipsum', 'Dolor'],
    href: '#proyectos',
  },
  {
    year: '2025',
    title: 'Proyecto Beta',
    summary: 'Consectetur adipiscing elit, ut enim ad minim veniam quis.',
    tags: ['Amet', 'Tempor', 'Labore'],
    href: '#proyectos',
  },
  {
    year: '2025',
    title: 'Proyecto Gamma',
    summary: 'Ut enim ad minim veniam, magna aliqua et dolore.',
    tags: ['Dolore', 'Magna', 'Aliqua'],
    href: '#proyectos',
  },
  {
    year: '2024',
    title: 'Proyecto Delta',
    summary: 'Sed do eiusmod tempor, quis nostrud exercitation ullamco.',
    tags: ['Veniam', 'Nostrud', 'Ullamco'],
    href: '#proyectos',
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