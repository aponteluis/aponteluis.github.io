import earthImg from '../assets/earth.jpg';
import type { MediaSource } from '../scripts/media';

export type ExperienceCategory =
  | 'laboral'
  | 'universidad'
  | 'practicas'
  | 'servicio-social'
  | 'proyecto'
  | 'certificacion';

export const EXPERIENCE_CATEGORY_LABELS: Record<ExperienceCategory, string> = {
  laboral: 'Laboral',
  universidad: 'Universidad',
  practicas: 'Prácticas',
  'servicio-social': 'Servicio social',
  proyecto: 'Proyecto',
  certificacion: 'Certificación',
};

export interface ExperienceMedia {
  type: 'image';
  src: MediaSource;
  alt: string;
  caption?: string;
}

export interface ExperienceMilestone {
  id: string;
  period: string;
  duration?: string;
  category: ExperienceCategory;
  title: string;
  org?: string;
  summary: string;
  details?: string;
  highlights?: readonly string[];
  tags?: readonly string[];
  media?: readonly ExperienceMedia[];
  href?: string;
}

export interface ExperienceStage {
  id: string;
  period: string;
  duration?: string;
  category: ExperienceCategory;
  role: string;
  org: string;
  desc: string;
  current?: boolean;
  milestones?: readonly ExperienceMilestone[];
}

export const EXPERIENCE: readonly ExperienceStage[] = [
  {
    id: 'consectetur-studio',
    period: '2024 — Actual',
    duration: 'En curso',
    category: 'laboral',
    role: 'Lorem Ipsum Dolor',
    org: 'Consectetur Studio',
    desc: 'Lorem ipsum dolor sit amet, tempor incididunt labore et dolore magna.',
    current: true,
    milestones: [
      {
        id: 'sistema-ui',
        period: '2025 — Actual',
        duration: '1 año',
        category: 'laboral',
        title: 'Sistema de diseño y componentes base',
        org: 'Consectetur Studio',
        summary: 'Estandarización de tokens visuales y arquitectura reutilizable en Astro y TypeScript.',
        details:
          'Consolidación de una librería ligera sin dependencias externas para unificar espaciado, tipografía y accesibilidad en múltiples vistas.',
        highlights: [
          'Reducción de duplicación CSS mediante tokens semánticos.',
          'Mejora de navegación por teclado y soporte para movimiento reducido.',
        ],
        tags: ['Astro', 'TypeScript', 'CSS'],
      },
    ],
  },
  {
    id: 'etapa-universitaria',
    period: '2021 — 2025',
    duration: '4 años',
    category: 'universidad',
    role: 'Ingeniería en Software',
    org: 'Eiusmod University',
    desc: 'Formación en desarrollo web, arquitectura de sistemas y bases de datos, complementada con proyectos aplicados.',
    milestones: [
      {
        id: 'practicas-profesionales',
        period: 'Ene — Jun 2025',
        duration: '6 meses',
        category: 'practicas',
        title: 'Prácticas en desarrollo frontend',
        org: 'Dolore Lab',
        summary: 'Implementación de vistas modulares y optimización de carga en aplicación interna.',
        details:
          'Colaboración con el equipo de producto para refactorizar formularios complejos, mejorar el contraste tipográfico y depurar el rendimiento en móviles.',
        highlights: [
          'Migración progresiva de componentes legados a TypeScript estricto.',
          'Integración de pruebas manuales de accesibilidad y foco visible.',
          'Documentación de convenciones de estilos y nomenclatura.',
        ],
        tags: ['TypeScript', 'HTML', 'CSS', 'Accesibilidad'],
        media: [
          {
            type: 'image',
            src: earthImg,
            alt: 'Vista de referencia del entorno desarrollado en prácticas',
            caption: 'Captura de entorno',
          },
          {
            type: 'image',
            src: earthImg,
            alt: 'Segunda vista de prueba para documentación de interfaz',
            caption: 'Documentación visual',
          },
        ],
      },
      {
        id: 'servicio-social',
        period: 'Ago — Dic 2024',
        duration: '5 meses',
        category: 'servicio-social',
        title: 'Servicio social en digitalización de acervo',
        org: 'Archivo Comunitario',
        summary: 'Organización y publicación de un catálogo consultable para registros locales.',
        details:
          'Diseño del flujo de catalogación y mantenimiento de un índice estático ligero que facilita la búsqueda rápida desde dispositivos modestos.',
        highlights: [
          'Clasificación estructurada de más de 200 registros documentales.',
          'Creación de una guía breve para futuras entregas del equipo.',
        ],
        tags: ['Catálogo', 'JSON', 'Documentación'],
        media: [
          {
            type: 'image',
            src: earthImg,
            alt: 'Registro fotográfico de ejemplo del archivo digitalizado',
            caption: 'Muestra del catálogo',
          },
        ],
      },
      {
        id: 'proyecto-alpha-uni',
        period: 'Mar — Jul 2024',
        duration: '4 meses',
        category: 'proyecto',
        title: 'Proyecto Alpha (Trabajo de curso)',
        org: 'Eiusmod University',
        summary: 'Aplicación web enfocada en visualización limpia y arquitectura estática.',
        details:
          'Desarrollo completo desde la definición de requisitos hasta el despliegue, priorizando tiempos de respuesta bajos y estructura mantenible.',
        highlights: [
          'Diseño monocromático centrado en jerarquía tipográfica.',
          'Enlace directo con la ficha técnica dentro del portafolio.',
        ],
        tags: ['Astro', 'Arquitectura', 'UI'],
        href: '/proyectos/proyecto-alpha',
      },
    ],
  },
  {
    id: 'certificacion-web',
    period: '2023',
    duration: '3 meses',
    category: 'certificacion',
    role: 'Certificación en Fundamentos Web',
    org: 'Tempor Institute',
    desc: 'Estudio intensivo de semántica HTML, accesibilidad WCAG y rendimiento en navegador.',
    milestones: [
      {
        id: 'certificacion-a11y',
        period: 'Oct — Dic 2023',
        duration: '2 meses',
        category: 'certificacion',
        title: 'Módulo de accesibilidad y estándares',
        summary: 'Prácticas de lectura de pantalla, contraste y navegación sin ratón.',
        tags: ['WCAG', 'ARIA', 'Semántica'],
      },
    ],
  },
];
