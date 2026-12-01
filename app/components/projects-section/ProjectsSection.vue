<template>
  <div id="projects" class="bg-primary min-h-screen py-20">
    <div class="mx-auto w-full max-w-5xl">
      <SectionTitle>
        {{ $t('projects.title') }}
      </SectionTitle>
    </div>

    <div class="p-3">
      <ProjectList :projects="projects" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import rawProjects from '~/assets/data/projects.json';
import type { Project, ProjectData } from '~/utils';

const { t } = useI18n({
  useScope: 'global',
});

const projectsData: ProjectData[] = rawProjects;

const formatYears = ({ endYear, startYear }: ProjectData): string =>
  startYear === endYear
    ? `${startYear}`
    : `${startYear}–${endYear ?? t('projects.present')}`;

const projects = computed<Project[]>(() =>
  projectsData.map(project => ({
    bullets: project.bullets.map(bullet => t(bullet)),
    context: t(project.context),
    demo: project.demo,
    description: t(project.description),
    id: project.id,
    image: project.image && {
      alt: t(project.image.alt),
      src: project.image.src,
    },
    name: t(project.name),
    source: project.source,
    technos: project.technos,
    years: formatYears(project),
  }))
);
</script>
