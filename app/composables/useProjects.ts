import rawProjects from '~/assets/data/projects.json';
import type { Project, ProjectData } from '~/utils';

const projectsData: ProjectData[] = rawProjects;

export const useProjects = () => {
  const { t } = useI18n({ useScope: 'global' });

  const formatYears = ({ endYear, startYear }: ProjectData): string =>
    startYear === endYear
      ? `${startYear}`
      : `${startYear}–${endYear ?? t('projects.present')}`;

  const projects = computed<Project[]>(() =>
    projectsData.map(project => ({
      caseStudy: {
        context: project.caseStudy.context && t(project.caseStudy.context),
        howItWorks: project.caseStudy.howItWorks?.map(step => ({
          note: t(step.note),
          title: t(step.title),
        })),
        result: project.caseStudy.result && t(project.caseStudy.result),
        whatIDid: project.caseStudy.whatIDid.map(item => t(item)),
      },
      context: t(project.context),
      demo: project.demo,
      featured: project.featured,
      id: project.id,
      images: project.images.map(image => ({
        alt: t(image.alt),
        src: image.src,
      })),
      name: t(project.name),
      source: project.source,
      summary: t(project.summary),
      technos: project.technos,
      years: formatYears(project),
    }))
  );

  return { projects };
};
