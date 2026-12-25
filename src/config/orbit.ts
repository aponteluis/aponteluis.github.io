export interface OrbitItem {
  id: string;
  slug: string;
  href: string;
  label: string;
  description: string;
  svg: string;
}

export const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: 'wm',
    slug: 'wm',
    href: '/wm',
    label: 'WM',
    description: 'Gestor de ventanas en mosaico para un entorno limpio y guiado por teclado.',
    svg: '<path d="M4.5 5.5h15v13h-15z"/><path d="M12.5 5.5v13"/><path d="M12.5 12h7"/>',
  },
  {
    id: 'diseno',
    slug: 'diseno',
    href: '/diseno',
    label: 'Diseño',
    description: 'Interfaces sobrias centradas en tipografía, jerarquía y espacio.',
    svg: '<path d="M5 17.5C5 10.5 10.5 6.5 19 6.5"/><path d="M12.5 6.5h6.5"/><circle cx="5" cy="17.5" r="1.5"/><circle cx="19" cy="6.5" r="1.5"/><circle cx="11.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  },
  {
    id: 'arquitectura',
    slug: 'arquitectura',
    href: '/arquitectura',
    label: 'Arquitectura',
    description: 'Estructuras pensadas con orden, claridad y propósito.',
    svg: '<path d="M12 4.5L4.5 8.75L12 13l7.5-4.25L12 4.5Z"/><path d="M4.5 12.25L12 16.5l7.5-4.25"/><path d="M4.5 15.75L12 20l7.5-4.25"/>',
  },
  {
    id: 'fotografia',
    slug: 'fotografia',
    href: '/fotografia',
    label: 'Fotografía',
    description: 'Observar la luz, el encuadre y los detalles cotidianos.',
    svg: '<path d="M4.5 8.5V6a1.5 1.5 0 0 1 1.5-1.5h2.5M15.5 4.5H18A1.5 1.5 0 0 1 19.5 6v2.5M19.5 15.5V18a1.5 1.5 0 0 1-1.5 1.5h-2.5M8.5 19.5H6A1.5 1.5 0 0 1 4.5 18v-2.5"/><circle cx="12" cy="12" r="3.2"/>',
  },
  {
    id: 'videojuegos',
    slug: 'videojuegos',
    href: '/videojuegos',
    label: 'Videojuegos',
    description: 'Mundos interactivos, mecánicas bien construidas y diseño sonoro.',
    svg: '<path d="M7.5 9.5v5M5 12h5"/><circle cx="16" cy="10.2" r="1.15"/><circle cx="18.2" cy="13.2" r="1.15"/><circle cx="13.8" cy="13.2" r="1.15"/>',
  },
  {
    id: 'cafe',
    slug: 'cafe',
    href: '/cafe',
    label: 'Café',
    description: 'Pausa fija antes de escribir código o abrir un proyecto.',
    svg: '<path d="M5.5 9.5h10v5a5 5 0 0 1-10 0v-5Z"/><path d="M15.5 11h1.75a1.75 1.75 0 0 1 0 3.5H15.5"/><path d="M6 12.2c1.8-.6 3.2.6 5 0s2.8-.6 4.2 0"/><path d="M8.5 6.8c0-.9.6-1.3.6-2.1M12 6.8c0-.9.6-1.3.6-2.1"/>',
  },
  {
    id: 'lectura',
    slug: 'lectura',
    href: '/lectura',
    label: 'Lectura',
    description: 'Ideas nuevas fuera de la pantalla y tiempo de calma.',
    svg: '<path d="M12 7.5c-2-1.4-4.8-1.7-7.5-1v11c2.7-.7 5.5-.4 7.5 1 2-1.4 4.8-1.7 7.5-1v-11c-2.7-.7-5.5-.4-7.5 1Z"/><path d="M12 7.5v11"/>',
  },
  {
    id: 'creatividad',
    slug: 'creatividad',
    href: '/creatividad',
    label: 'Creatividad',
    description: 'Conectar lo técnico con lo visual y lo experimental.',
    svg: '<path d="M11 4.5c.4 4.2 2.3 6.1 6.5 6.5-4.2.4-6.1 2.3-6.5 6.5-.4-4.2-2.3-6.1-6.5-6.5 4.2-.4 6.1-2.3 6.5-6.5Z"/><path d="M17.8 4.8v2.4M16.6 6h2.4"/>',
  },
  {
    id: 'composicion',
    slug: 'composicion',
    href: '/composicion',
    label: 'Composición',
    description: 'Crear melodías, atmósferas y arreglos sonoros desde cero.',
    svg: '<path d="M9 17.5V7.5l9.5-2v10"/><path d="M9 10.5l9.5-2"/><circle cx="6.75" cy="17.5" r="2.25"/><circle cx="16.25" cy="15.5" r="2.25"/>',
  },
];
