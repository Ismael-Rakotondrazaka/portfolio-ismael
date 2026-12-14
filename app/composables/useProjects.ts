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
        features: project.caseStudy.features?.map(item => t(item)),
        overview: project.caseStudy.overview && t(project.caseStudy.overview),
        responsibilities: project.caseStudy.responsibilities?.map(item =>
          t(item)
        ),
        role: project.caseStudy.role && t(project.caseStudy.role),
        technical: project.caseStudy.technical.map(item => t(item)),
      },
      context: t(project.context),
      demo: project.demo,
      featured: project.featured,
      id: project.id,
      images: project.images.map(image => ({
        alt: t(image.alt),
        height: image.height,
        src: image.src,
        width: image.width,
      })),
      mobileImages: project.mobileImages?.map(image => ({
        alt: t(image.alt),
        height: image.height,
        src: image.src,
        width: image.width,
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
