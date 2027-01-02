import { ORBIT_ITEMS } from '../config/orbit';
import { PROJECTS } from '../config/home';
import { EXPERIENCE } from '../config/experience';

const assertUnique = (values: readonly string[], label: string) => {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) {
      throw new Error(`Config validation error: duplicate ${label} "${value}"`);
    }
    seen.add(value);
  }
};

let validated = false;

export const validateConfig = () => {
  if (validated) return;
  validated = true;

  assertUnique(
    ORBIT_ITEMS.map((item) => item.slug),
    'ORBIT_ITEMS slug',
  );

  const projectSlugs = PROJECTS.map((project) => project.slug);
  assertUnique(projectSlugs, 'PROJECTS slug');
  const projectSlugSet = new Set(projectSlugs);

  assertUnique(
    EXPERIENCE.map((stage) => stage.id),
    'EXPERIENCE stage id',
  );

  for (const stage of EXPERIENCE) {
    const milestones = stage.milestones ?? [];
    assertUnique(
      milestones.map((milestone) => milestone.id),
      `EXPERIENCE milestone id in stage "${stage.id}"`,
    );

    for (const milestone of milestones) {
      if (milestone.href && milestone.href.startsWith('/proyectos/')) {
        const rawSlug = milestone.href
          .slice('/proyectos/'.length)
          .split(/[?#]/)[0]
          .replace(/^\/+|\/+$/g, '');
        if (rawSlug && !projectSlugSet.has(rawSlug)) {
          throw new Error(
            `Config validation error: milestone "${milestone.id}" in stage "${stage.id}" links to unknown project slug "${rawSlug}" (${milestone.href})`,
          );
        }
      }
    }
  }
};
