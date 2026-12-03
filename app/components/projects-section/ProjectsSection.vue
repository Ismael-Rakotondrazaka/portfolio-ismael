<template>
  <PageSection id="projects">
    <SectionHeading
      :link-to="{ name: 'projects' }"
      :link-text="$t('projects.allProjects')"
    >
      {{ $t('projects.title') }}
    </SectionHeading>

    <ProjectGrid :projects="projects" />
  </PageSection>
</template>

<script lang="ts" setup>
const { projects } = useProjects();
</script>
