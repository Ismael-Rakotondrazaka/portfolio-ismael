<template>
  <PageSection id="projects">
    <SectionHeading
      :link-to="{ name: 'projects' }"
      :link-text="$t('projects.allProjects')"
    >
      {{ $t('home.projects.title') }}
    </SectionHeading>

    <ProjectGrid :projects="featuredProjects" />
  </PageSection>
</template>

<script lang="ts" setup>
const { projects } = useProjects();

const featuredProjects = computed(() =>
  projects.value.filter(project => project.featured)
);
</script>
