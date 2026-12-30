import earthImg from '../assets/earth.jpg';
import type { MediaSource } from '../scripts/media';
import { ORBIT_ITEMS, type OrbitItem } from './orbit';

export function getOrbitItem(slug: string): OrbitItem {
  const item = ORBIT_ITEMS.find((entry) => entry.slug === slug);
  if (!item) {
    throw new Error(`Missing orbit item for slug: ${slug}`);
  }
  return item;
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface WmPane {
  title: string;
  tag: string;
  note: string;
  primary?: boolean;
}

export interface KeybindItem {
  keys: readonly string[];
  action: string;
}

export interface WmData {
  lead: string;
  panes: readonly WmPane[];
  specs: readonly SpecItem[];
  keybinds: readonly KeybindItem[];
}

export interface DesignStudy {
  title: string;
  meta: string;
  note: string;
  src?: MediaSource;
  alt: string;
  featured?: boolean;
}

export interface TopicColumn {
  title: string;
  copy: string;
}

export interface DisenoData {
  lead: string;
  studies: readonly DesignStudy[];
  criteria: readonly TopicColumn[];
}

export interface ArchitectureStage {
  index: string;
  title: string;
  note: string;
  detail: string;
}

export interface ArchitectureStudy {
  title: string;
  meta: string;
  copy: string;
}

export interface ArquitecturaData {
  lead: string;
  stages: readonly ArchitectureStage[];
  references: readonly ArchitectureStudy[];
}

export interface PhotoFrame {
  title: string;
  meta: string;
  src?: MediaSource;
  alt: string;
  featured?: boolean;
}

export interface FotografiaData {
  lead: string;
  frames: readonly PhotoFrame[];
}

export interface GameLogItem {
  title: string;
  meta: string;
  note: string;
  active?: boolean;
}

export interface VideojuegosData {
  lead: string;
  log: readonly GameLogItem[];
  notes: readonly TopicColumn[];
}

export interface CoffeeOrigin {
  name: string;
  meta: string;
  note: string;
}

export interface CafeData {
  lead: string;
  recipe: readonly SpecItem[];
  origins: readonly CoffeeOrigin[];
}

export type BookStatus = 'leyendo' | 'leido' | 'pendiente';

export interface BookItem {
  title: string;
  author: string;
  category: string;
  year: number;
  pages: number;
  status: BookStatus;
  note: string;
  isbn?: string;
}

export interface QuoteItem {
  text: string;
  source: string;
}

export interface LecturaData {
  lead: string;
  quote: QuoteItem;
  shelfDescription: string;
  books: readonly BookItem[];
}

export interface ExperimentItem {
  index: string;
  title: string;
  format: string;
  note: string;
  src?: MediaSource;
  alt?: string;
  href?: string;
}

export interface CreatividadData {
  lead: string;
  experiments: readonly ExperimentItem[];
}

export interface BandcampBanner {
  kicker: string;
  title: string;
  description: string;
  href: string;
  cover?: string;
  coverAlt?: string;
}

export interface TrackItem {
  index: string;
  title: string;
  meta: string;
  duration: string;
  href?: string;
  previewSrc?: string;
}

export interface ComposicionData {
  lead: string;
  banner: BandcampBanner;
  tracks: readonly TrackItem[];
  tools: readonly string[];
}

export const WM: WmData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt.',
  panes: [
    {
      title: 'Lorem ipsum',
      tag: '01 · Dolor',
      note: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      primary: true,
    },
    {
      title: 'Sit amet',
      tag: '02 · Elit',
      note: 'Ut enim ad minim veniam quis nostrud exercitation.',
    },
    {
      title: 'Consectetur',
      tag: '03 · Labore',
      note: 'Duis aute irure dolor in reprehenderit voluptate velit.',
    },
  ],
  specs: [
    { label: 'Lorem', value: 'Ipsum dolor sit amet' },
    { label: 'Consectetur', value: 'Adipiscing elit' },
    { label: 'Tempor', value: 'Eiusmod 0.0' },
    { label: 'Labore', value: 'Magna aliqua' },
    { label: 'Veniam', value: 'Nostrud exercitation' },
  ],
  keybinds: [
    { keys: ['Mod', 'Return'], action: 'Lorem ipsum dolor sit amet' },
    { keys: ['Mod', 'D'], action: 'Consectetur adipiscing elit' },
    { keys: ['Mod', 'H/J/K/L'], action: 'Sed do eiusmod tempor incididunt' },
    { keys: ['Mod', 'Shift', 'Q'], action: 'Ut labore et dolore magna aliqua' },
    { keys: ['Mod', '1..9'], action: 'Quis nostrud exercitation ullamco' },
  ],
};

export const DISENO: DisenoData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit ut labore et dolore magna aliqua.',
  studies: [
    {
      title: 'Lorem ipsum dolor',
      meta: '2026 · Ipsum',
      note: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      alt: 'Lorem ipsum',
      featured: true,
    },
    {
      title: 'Sit amet elit',
      meta: '2025 · Dolor',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
      alt: 'Sit amet',
    },
    {
      title: 'Tempor incididunt',
      meta: '2025 · Labore',
      note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
      alt: 'Tempor incididunt',
    },
  ],
  criteria: [
    {
      title: 'Lorem ipsum',
      copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      title: 'Dolor sit amet',
      copy: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
  ],
};

export const ARQUITECTURA: ArquitecturaData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  stages: [
    {
      index: '01',
      title: 'Lorem ipsum',
      note: 'Dolor sit amet',
      detail: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      index: '02',
      title: 'Ut enim',
      note: 'Minim veniam',
      detail: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    {
      index: '03',
      title: 'Duis aute',
      note: 'Irure dolor',
      detail: 'In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    },
  ],
  references: [
    {
      title: 'Lorem ipsum',
      meta: '2026 · Dolor',
      copy: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.',
    },
    {
      title: 'Sit amet elit',
      meta: '2025 · Tempor',
      copy: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
  ],
};

export const FOTOGRAFIA: FotografiaData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
  frames: [
    {
      title: 'Lorem ipsum',
      meta: '35mm · f/2.8 · 1/250',
      alt: 'Lorem ipsum',
      featured: true,
      src: earthImg,
    },
    {
      title: 'Dolor sit amet',
      meta: '50mm · f/2.0 · 1/500',
      alt: 'Dolor sit amet',
      src: earthImg,
    },
    {
      title: 'Consectetur elit',
      meta: '28mm · f/4.0 · 1/125',
      alt: 'Consectetur elit',
      src: earthImg,
    },
  ],
};

export const VIDEOJUEGOS: VideojuegosData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit ut labore et dolore.',
  log: [
    {
      title: 'Lorem ipsum',
      meta: '2026 · PC',
      note: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      active: true,
    },
    {
      title: 'Dolor sit amet',
      meta: '2025 · Consola',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    {
      title: 'Consectetur elit',
      meta: '2024 · PC',
      note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
    },
    {
      title: 'Tempor incididunt',
      meta: '2023 · Portátil',
      note: 'Excepteur sint occaecat cupidatat non proident sunt in culpa.',
    },
  ],
  notes: [
    {
      title: 'Lorem ipsum',
      copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    },
    {
      title: 'Dolor sit amet',
      copy: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
    },
  ],
};

export const CAFE: CafeData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  recipe: [
    { label: 'Método', value: 'Lorem ipsum' },
    { label: 'Proporción', value: '1:16' },
    { label: 'Temperatura', value: '93 °C' },
    { label: 'Molienda', value: 'Media-fina' },
    { label: 'Tiempo', value: '02:45' },
  ],
  origins: [
    {
      name: 'Lorem ipsum',
      meta: 'Lavado · 1600 msnm',
      note: 'Dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
    },
    {
      name: 'Sit amet dolor',
      meta: 'Natural · 1450 msnm',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    {
      name: 'Consectetur elit',
      meta: 'Honey · 1720 msnm',
      note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
  ],
};

export const LECTURA: LecturaData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit ut labore et dolore.',
  quote: {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    source: 'Lorem ipsum — Auctor Lorem',
  },
  shelfDescription:
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  books: [
    {
      title: 'Lorem ipsum dolor',
      author: 'Auctor Lorem',
      category: 'Ensayo',
      year: 2024,
      pages: 280,
      status: 'leyendo',
      note: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      isbn: '9788408176022',
    },
    {
      title: 'Sit amet consectetur',
      author: 'Auctor Ipsum',
      category: 'Ficción',
      year: 2021,
      pages: 410,
      status: 'leido',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    {
      title: 'Adipiscing elit',
      author: 'Auctor Dolor',
      category: 'Diseño',
      year: 2019,
      pages: 192,
      status: 'leido',
      note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
    },
    {
      title: 'Tempor incididunt',
      author: 'Auctor Elit',
      category: 'Filosofía',
      year: 2016,
      pages: 340,
      status: 'leido',
      note: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    },
    {
      title: 'Labore et dolore',
      author: 'Auctor Magna',
      category: 'Tecnología',
      year: 2023,
      pages: 520,
      status: 'pendiente',
      note: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.',
    },
    {
      title: 'Magna aliqua enim',
      author: 'Auctor Veniam',
      category: 'Arquitectura',
      year: 2020,
      pages: 224,
      status: 'leido',
      note: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    },
  ],
};

export const CREATIVIDAD: CreatividadData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
  experiments: [
    {
      index: '01',
      title: 'Lorem ipsum',
      format: 'Dolor · Visual',
      note: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      alt: 'Lorem ipsum',
      href: '#experimentos',
    },
    {
      index: '02',
      title: 'Sit amet elit',
      format: 'Ipsum · Sonido',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      alt: 'Sit amet elit',
    },
    {
      index: '03',
      title: 'Tempor labore',
      format: 'Elit · Código',
      note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
      alt: 'Tempor labore',
      href: '#experimentos',
    },
    {
      index: '04',
      title: 'Magna aliqua',
      format: 'Amet · Ensayo',
      note: 'Excepteur sint occaecat cupidatat non proident sunt in culpa.',
      alt: 'Magna aliqua',
    },
  ],
};

export const COMPOSICION: ComposicionData = {
  lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  banner: {
    kicker: 'Bandcamp',
    title: 'Lorem ipsum dolor',
    description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    href: 'https://bandcamp.com',
  },
  tracks: [
    {
      index: '01',
      title: 'Lorem ipsum',
      meta: '2026 · Single',
      duration: '03:42',
      href: 'https://bandcamp.com',
    },
    {
      index: '02',
      title: 'Dolor sit amet',
      meta: '2025 · EP',
      duration: '04:18',
    },
    {
      index: '03',
      title: 'Consectetur elit',
      meta: '2025 · Demo',
      duration: '02:56',
      href: 'https://bandcamp.com',
    },
    {
      index: '04',
      title: 'Tempor incididunt',
      meta: '2024 · Sketch',
      duration: '05:09',
    },
  ],
  tools: ['Lorem', 'Ipsum', 'Dolor', 'Sit Amet', 'Tempor', 'Labore'],
};
